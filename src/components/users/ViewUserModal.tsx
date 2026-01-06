import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { User, properties, getRoleLabel } from '@/data/dummyData';
import { workingSupabaseService } from '@/lib/workingSupabaseService';
import { useToastContext } from '@/contexts/ToastContext';
import { Mail, Phone, Calendar, Key, Building2 } from 'lucide-react';

interface ViewUserModalProps {
  user: User;
  onClose: () => void;
  onEdit: (user: User) => void;
}

export const ViewUserModal: React.FC<ViewUserModalProps> = ({ user, onClose, onEdit }) => {
  const { showToast } = useToastContext();
  const [userData, setUserData] = useState<User>(user);
  const [loading, setLoading] = useState(false);
  const [assignedProperties, setAssignedProperties] = useState<Property[]>([]);
  const [loadingProperties, setLoadingProperties] = useState(false);

  // Fetch fresh user data from database
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const result = await workingSupabaseService.getUserById(user.id);
        
        if (result.success && result.user) {
          // Convert Supabase user to our User format
          const convertedUser: User = {
            id: result.user.id,
            fullName: result.user.full_name,
            email: result.user.email,
            phone: result.user.phone,
            role: result.user.role as any,
            status: result.user.status ? 'active' : 'inactive',
            avatar: '', // Default avatar
            avatarColor: '#3B82F6', // Default color
            createdDate: result.user.created_at,
            lastLogin: new Date().toISOString(),
            passwordChangedDate: result.user.updated_at,
            assignedProperties: result.user.assigned_properties || []
          };
          setUserData(convertedUser);
        } else {
          showToast('error', result.error || 'Failed to fetch user data');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        showToast('error', 'An error occurred while fetching user data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user.id, showToast]);

  // Fetch assigned properties from API
  useEffect(() => {
    const fetchAssignedProperties = async () => {
      if (!userData.assignedProperties || userData.assignedProperties.length === 0) {
        setAssignedProperties([]);
        return;
      }

      setLoadingProperties(true);
      try {
        const result = await workingSupabaseService.getProperties();
        if (result.success && result.properties) {
          // Filter properties that are assigned to this user
          const assigned = result.properties
            .filter((p: WorkingPropertyData) => userData.assignedProperties.includes(p.id || ''))
            .map((data: WorkingPropertyData) => ({
              id: data.id || '',
              name: data.property_name || '',
              propertyType: data.property_type as any || 'house',
              location: {
                addressMode: 'full' as const,
                street: data.street || '',
                city: data.city || '',
                state: data.state || '',
                country: data.country || 'USA',
                zipCode: data.zipcode?.toString() || '',
              },
              status: data.active_status ? 'listed' : 'unlisted',
              cleaningStatus: 'clean' as const,
              images: [],
              coverImage: data.cover_image || data.image || '',
            }));
          setAssignedProperties(assigned);
        }
      } catch (error) {
        console.error('Error fetching assigned properties:', error);
      } finally {
        setLoadingProperties(false);
      }
    };

    fetchAssignedProperties();
  }, [userData.assignedProperties]);

  const assignedProps = assignedProperties;

  if (loading) {
    return (
      <Modal
        isOpen={true}
        onClose={onClose}
        title="User Details"
        size="lg"
        footer={
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        }
      >
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading user details...</p>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="User Details"
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={() => onEdit(userData)}>
            Edit User
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-border">
          <Avatar initials={userData.avatar} color={userData.avatarColor} size="xl" />
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-foreground">{userData.fullName}</h3>
            <div className="flex items-center gap-2 mt-2">
              <Badge role={userData.role} />
              <Badge variant={userData.status === 'active' ? 'success' : 'default'}>
                {userData.status === 'active' ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
            Contact Information
          </h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{userData.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{userData.phone}</span>
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
            Account Details
          </h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Joined: </span>
                <span className="text-foreground">{userData.createdDate}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Last Login: </span>
                <span className="text-foreground">{userData.lastLogin}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Key className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Password Changed: </span>
                <span className="text-foreground">{userData.passwordChangedDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Properties */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
            Assigned Properties
          </h4>
          {loadingProperties ? (
            <div className="text-sm text-muted-foreground p-2">Loading properties...</div>
          ) : assignedProps.length > 0 ? (
            <div className="space-y-2">
              {assignedProps.map((property) => (
                <div
                  key={property.id}
                  className="flex items-center gap-3 p-3 bg-muted/50 rounded-md"
                >
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{property.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {property.location.city}, {property.location.state}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground p-2">No properties assigned</div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
            Quick Actions
          </h4>
          <div className="flex flex-wrap gap-2">
            <Button 
              size="sm" 
              variant="outline"
              onClick={async () => {
                try {
                  setLoading(true);
                  // Reset password functionality - you may need to implement this in your backend
                  const result = await workingSupabaseService.resetUserPassword(userData.id);
                  if (result.success) {
                    showToast('success', 'Password reset email sent successfully!');
                  } else {
                    showToast('error', result.error || 'Failed to reset password');
                  }
                } catch (error) {
                  console.error('Error resetting password:', error);
                  showToast('error', 'An error occurred while resetting password');
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading}
            >
              Reset Password
            </Button>
            <Button
              size="sm"
              variant={userData.status === 'active' ? 'destructive' : 'default'}
              onClick={async () => {
                try {
                  setLoading(true);
                  const newStatus = userData.status === 'active' ? 'inactive' : 'active';
                  const result = await workingSupabaseService.updateUser(userData.id, {
                    status: newStatus === 'active'
                  });
                  if (result.success) {
                    setUserData({ ...userData, status: newStatus });
                    showToast('success', `User ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully!`);
                  } else {
                    showToast('error', result.error || 'Failed to update user status');
                  }
                } catch (error) {
                  console.error('Error updating user status:', error);
                  showToast('error', 'An error occurred while updating user status');
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading}
            >
              {userData.status === 'active' ? 'Deactivate' : 'Activate'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
