import React, { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/common/Input';
import { User } from '@/data/dummyData';
import { AlertTriangle } from 'lucide-react';

interface DeleteUserModalProps {
  user: User;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteUserModal: React.FC<DeleteUserModalProps> = ({ user, onClose, onConfirm }) => {
  const [confirmText, setConfirmText] = useState('');
  const isValid = confirmText === 'DELETE';

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Delete User"
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={!isValid}>
            Delete User
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-4 bg-danger/10 border border-danger rounded-lg">
          <AlertTriangle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-danger mb-1">Warning: This action cannot be undone!</p>
            <p className="text-sm text-foreground">
              You are about to permanently delete <strong>{user.fullName}</strong>
            </p>
          </div>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <p className="text-sm font-medium text-foreground mb-2">The following will be deleted:</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>User account and profile information</li>
            <li>Access permissions and role assignments</li>
            <li>Activity history and logs</li>
            <li>Associated data and records</li>
          </ul>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Type <strong className="text-danger">DELETE</strong> to confirm
          </label>
          <input
            placeholder="DELETE"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <p className="mt-1.5 text-sm text-muted-foreground">This confirmation is case-sensitive</p>
        </div>
      </div>
    </Modal>
  );
};
