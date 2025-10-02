import React from 'react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { User, properties, getRoleLabel } from '@/data/dummyData';
import { Mail, Phone, Calendar, Key, Building2 } from 'lucide-react';

interface ViewUserModalProps {
  user: User;
  onClose: () => void;
  onEdit: (user: User) => void;
}

export const ViewUserModal: React.FC<ViewUserModalProps> = ({ user, onClose, onEdit }) => {
  const assignedProps = properties.filter(p => user.assignedProperties.includes(p.id));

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
          <Button onClick={() => onEdit(user)}>
            Edit User
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-border">
          <Avatar initials={user.avatar} color={user.avatarColor} size="xl" />
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-foreground">{user.fullName}</h3>
            <div className="flex items-center gap-2 mt-2">
              <Badge role={user.role} />
              <Badge variant={user.status === 'active' ? 'success' : 'default'}>
                {user.status === 'active' ? 'Active' : 'Inactive'}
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
              <span className="text-foreground">{user.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{user.phone}</span>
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
                <span className="text-foreground">{user.createdDate}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Last Login: </span>
                <span className="text-foreground">{user.lastLogin}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Key className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Password Changed: </span>
                <span className="text-foreground">{user.passwordChangedDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Properties */}
        {assignedProps.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
              Assigned Properties
            </h4>
            <div className="space-y-2">
              {assignedProps.map((property) => (
                <div
                  key={property.id}
                  className="flex items-center gap-3 p-3 bg-muted/50 rounded-md"
                >
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{property.name}</p>
                    <p className="text-xs text-muted-foreground">{property.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
            Quick Actions
          </h4>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline">
              Reset Password
            </Button>
            <Button
              size="sm"
              variant={user.status === 'active' ? 'warning' : 'success'}
            >
              {user.status === 'active' ? 'Deactivate' : 'Activate'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
