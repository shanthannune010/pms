import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { AlertTriangle } from 'lucide-react';

interface DeletePropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  propertyName: string;
  connectedChannels: string[];
  isLoading?: boolean;
}

export const DeletePropertyModal: React.FC<DeletePropertyModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  propertyName,
  connectedChannels,
  isLoading = false,
}) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-danger/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-danger" />
            </div>
            <div className="flex-1">
              <AlertDialogTitle className="text-xl">Delete Property?</AlertDialogTitle>
            </div>
          </div>
          <AlertDialogDescription className="text-base space-y-3">
            <p>
              Are you sure you want to delete <strong>{propertyName}</strong>? This action cannot be undone.
            </p>
            {connectedChannels.length > 0 && (
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-3 space-y-2">
                <p className="font-semibold text-warning flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Warning
                </p>
                <p className="text-sm text-foreground">
                  This property is connected to the following channels:
                </p>
                <ul className="list-disc list-inside text-sm text-foreground space-y-1 ml-2">
                  {connectedChannels.map(channel => (
                    <li key={channel} className="capitalize">{channel}</li>
                  ))}
                </ul>
                <p className="text-sm text-foreground font-medium">
                  Deleting will unlist the property from all connected OTAs.
                </p>
              </div>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-danger text-danger-foreground hover:bg-danger/90"
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete Property'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
