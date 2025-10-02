import React, { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/ui/button';
import { useToastContext } from '@/contexts/ToastContext';
import { addUser, UserRole, properties } from '@/data/dummyData';
import { Mail, Phone, User } from 'lucide-react';

interface AddUserModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const AddUserModal: React.FC<AddUserModalProps> = ({ onClose, onSuccess }) => {
  const { showToast } = useToastContext();
  const [loading, setLoading] = useState(false);
  const [sendInvitation, setSendInvitation] = useState(true);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'staff' as UserRole,
    password: '',
    confirmPassword: '',
    assignedProperties: [] as string[],
    status: 'active' as 'active' | 'inactive',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const showPropertyAssignment = ['general_manager', 'reservation_manager', 'staff'].includes(formData.role);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    
    if (!sendInvitation) {
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    
    setTimeout(() => {
      const colors = ['#8B5CF6', '#3B82F6', '#14B8A6', '#22C55E', '#64748B', '#EC4899', '#F59E0B'];
      const nameParts = formData.fullName.split(' ');
      const initials = nameParts.map(n => n[0]).join('').substring(0, 2).toUpperCase();

      const newUser = {
        id: `user-${Date.now()}`,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        status: formData.status,
        avatar: initials,
        avatarColor: colors[Math.floor(Math.random() * colors.length)],
        createdDate: new Date().toISOString().split('T')[0],
        lastLogin: new Date().toISOString().split('T')[0],
        passwordChangedDate: new Date().toISOString().split('T')[0],
        assignedProperties: formData.assignedProperties,
      };

      addUser(newUser);
      showToast('success', sendInvitation ? 'User added and invitation sent!' : 'User added successfully!');
      setLoading(false);
      onSuccess();
    }, 1000);
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Add New User"
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Adding...' : 'Add User'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="John Doe"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          icon={<User className="w-4 h-4" />}
          error={errors.fullName}
          required
        />

        <Input
          type="email"
          label="Email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          icon={<Mail className="w-4 h-4" />}
          error={errors.email}
          required
        />

        <Input
          type="tel"
          label="Phone Number"
          placeholder="+1 234-567-8900"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          icon={<Phone className="w-4 h-4" />}
          error={errors.phone}
          required
        />

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Role <span className="text-danger">*</span>
          </label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole, assignedProperties: [] })}
            className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="super_admin">Super Admin</option>
            <option value="general_manager">General Manager</option>
            <option value="reservation_manager">Reservation Manager</option>
            <option value="owner">Owner</option>
            <option value="staff">Staff</option>
          </select>
        </div>

        {showPropertyAssignment && (
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Assigned Properties
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto p-2 border border-input rounded-md">
              {properties.map((property) => (
                <label key={property.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.assignedProperties.includes(property.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData({
                          ...formData,
                          assignedProperties: [...formData.assignedProperties, property.id],
                        });
                      } else {
                        setFormData({
                          ...formData,
                          assignedProperties: formData.assignedProperties.filter((id) => id !== property.id),
                        });
                      }
                    }}
                    className="w-4 h-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                  />
                  <span className="text-sm text-foreground">{property.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-border pt-4">
          <label className="flex items-center gap-2 cursor-pointer mb-3">
            <input
              type="checkbox"
              checked={sendInvitation}
              onChange={(e) => setSendInvitation(e.target.checked)}
              className="w-4 h-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
            />
            <span className="text-sm text-foreground">Send invitation email (recommended)</span>
          </label>

          {!sendInvitation && (
            <div className="space-y-4">
              <Input
                type="password"
                label="Password"
                placeholder="Enter password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                error={errors.password}
                required
              />
              <Input
                type="password"
                label="Confirm Password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                error={errors.confirmPassword}
                required
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="active"
                checked={formData.status === 'active'}
                onChange={(e) => setFormData({ ...formData, status: 'active' })}
                className="w-4 h-4 text-primary focus:ring-2 focus:ring-ring"
              />
              <span className="text-sm text-foreground">Active</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="inactive"
                checked={formData.status === 'inactive'}
                onChange={(e) => setFormData({ ...formData, status: 'inactive' })}
                className="w-4 h-4 text-primary focus:ring-2 focus:ring-ring"
              />
              <span className="text-sm text-foreground">Inactive</span>
            </label>
          </div>
        </div>
      </form>
    </Modal>
  );
};
