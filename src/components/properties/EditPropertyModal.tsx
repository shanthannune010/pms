import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToastContext } from '@/contexts/ToastContext';

interface EditPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: string;
  data: any;
  onSave: (data: any) => void;
}

export const EditPropertyModal: React.FC<EditPropertyModalProps> = ({
  isOpen,
  onClose,
  section,
  data,
  onSave,
}) => {
  const { showToast } = useToastContext();
  const [formData, setFormData] = useState(data);

  // Update formData when data changes
  React.useEffect(() => {
    if (data) {
      setFormData(data);
    }
  }, [data]);

  const handleSave = () => {
    onSave(formData);
    showToast('success', `${section} updated successfully`);
    onClose();
  };

  // Don't render if no data
  if (!formData) {
    return null;
  }

  const renderFields = () => {
    switch (section) {
      case 'Property Information':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Property Name</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="propertySize">Property Size</Label>
              <Input
                id="propertySize"
                type="number"
                value={formData.propertySize || ''}
                onChange={(e) => setFormData({ ...formData, propertySize: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="occupancy">Occupancy</Label>
              <Input
                id="occupancy"
                type="number"
                value={formData.occupancy || ''}
                onChange={(e) => setFormData({ ...formData, occupancy: e.target.value })}
              />
            </div>
          </div>
        );
      
      case 'Location':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="street">Street</Label>
              <Input
                id="street"
                value={formData.location?.street || ''}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  location: { ...formData.location, street: e.target.value } 
                })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.location?.city || ''}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    location: { ...formData.location, city: e.target.value } 
                  })}
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={formData.location?.state || ''}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    location: { ...formData.location, state: e.target.value } 
                  })}
                />
              </div>
            </div>
          </div>
        );
      
      case 'Description':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.description?.title || ''}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  description: { ...formData.description, title: e.target.value } 
                })}
              />
            </div>
            <div>
              <Label htmlFor="summary">Summary</Label>
              <Textarea
                id="summary"
                value={formData.description?.summary || ''}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  description: { ...formData.description, summary: e.target.value } 
                })}
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="space">The Space</Label>
              <Textarea
                id="space"
                value={formData.description?.space || ''}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  description: { ...formData.description, space: e.target.value } 
                })}
                rows={3}
              />
            </div>
          </div>
        );
      
      case 'Legal Information':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="legalEntity">Legal Entity</Label>
              <Input
                id="legalEntity"
                value={formData.legalEntity || ''}
                onChange={(e) => setFormData({ ...formData, legalEntity: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="registrationNumber">Registration Number</Label>
              <Input
                id="registrationNumber"
                value={formData.registrationNumber || ''}
                onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="jurisdiction">Jurisdiction</Label>
              <Input
                id="jurisdiction"
                value={formData.registrationJurisdiction || ''}
                onChange={(e) => setFormData({ ...formData, registrationJurisdiction: e.target.value })}
              />
            </div>
          </div>
        );
      
      default:
        return <p className="text-muted-foreground">Edit form for {section}</p>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit {section}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {renderFields()}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
