import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/ui/button';
import { useToastContext } from '@/contexts/ToastContext';
import { User, UserRole } from '@/data/dummyData';
import { Property } from '@/data/propertyData';
import { workingSupabaseService, WorkingPropertyData } from '@/lib/workingSupabaseService';
import { Mail, Phone, User as UserIcon } from 'lucide-react';

interface EditUserModalProps {
  user: User;
  onClose: () => void;
  onSuccess: () => void;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({ user, onClose, onSuccess }) => {
  const { showToast } = useToastContext();
  const [loading, setLoading] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loadingProperties, setLoadingProperties] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    assignedProperties: user.assignedProperties,
    status: user.status,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const showPropertyAssignment = ['Property Manager', 'Tenant', 'Maintenance'].includes(formData.role);

  // Fetch properties from API
  useEffect(() => {
    const fetchProperties = async () => {
      if (!showPropertyAssignment) return;
      
      setLoadingProperties(true);
      try {
        const result = await workingSupabaseService.getProperties();
        if (result.success && result.properties) {
          // Transform WorkingPropertyData to Property format
          const transformedProperties: Property[] = result.properties.map((data: WorkingPropertyData) => ({
            id: data.id || '',
            name: data.property_name || '',
            propertyType: data.property_type as any || 'house',
            location: {
              addressMode: 'full',
              street: data.street || '',
              city: data.city || '',
              state: data.state || '',
              country: data.country || 'USA',
              zipCode: data.zipcode?.toString() || '',
            },
            status: data.active_status ? 'listed' : 'unlisted',
            cleaningStatus: 'clean',
            images: [],
            coverImage: data.cover_image || data.image || '',
          }));
          setProperties(transformedProperties);
        }
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoadingProperties(false);
      }
    };

    fetchProperties();
  }, [showPropertyAssignment]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      const userData = {
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        status: formData.status === 'active',
        company_id: 'default-company-id', // You can make this dynamic based on your needs
        assigned_properties: formData.assignedProperties,
      };

      const result = await workingSupabaseService.updateUser(user.id, userData);

      if (result.success) {
        showToast('success', 'User updated successfully!');
        onSuccess();
      } else {
        showToast('error', result.error || 'Failed to update user');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      showToast('error', 'An error occurred while updating user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Edit User"
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-muted/50 p-3 rounded-md text-sm space-y-1">
          <p><span className="text-muted-foreground">User ID:</span> {user.id}</p>
          <p><span className="text-muted-foreground">Created:</span> {user.createdDate}</p>
          <p><span className="text-muted-foreground">Last Login:</span> {user.lastLogin}</p>
        </div>

        <Input
          label="Full Name"
          placeholder="John Doe"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          icon={<UserIcon className="w-4 h-4" />}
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
            <option value="Property Manager">Property Manager</option>
            <option value="Tenant">Tenant</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>

        {showPropertyAssignment && (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium text-foreground">
                Assigned Properties
              </label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setFormData({
                      ...formData,
                      assignedProperties: properties.map(p => p.id),
                    });
                  }}
                  className="text-xs h-7"
                >
                  Select All
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setFormData({
                      ...formData,
                      assignedProperties: [],
                    });
                  }}
                  className="text-xs h-7"
                >
                  Deselect All
                </Button>
              </div>
            </div>
            {loadingProperties ? (
              <div className="text-sm text-muted-foreground p-2">Loading properties...</div>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto p-2 border border-input rounded-md">
                {properties.length === 0 ? (
                  <div className="text-sm text-muted-foreground">No properties available</div>
                ) : (
                  properties.map((property) => (
                    <label key={property.id} className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 p-1 rounded">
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
                  ))
                )}
              </div>
            )}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="active"
                checked={formData.status === 'active'}
                onChange={() => setFormData({ ...formData, status: 'active' })}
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
                onChange={() => setFormData({ ...formData, status: 'inactive' })}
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
