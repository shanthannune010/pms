import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Star } from 'lucide-react';
import { Badge } from '@/components/common/Badge';

interface ImageData {
  url: string;
  description: string;
  category: string;
  isCover: boolean;
}

interface ImageManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
}

const imageCategories = [
  'Bedroom',
  'Living Room',
  'Kitchen',
  'Bathroom',
  'Dining Room',
  'Exterior',
  'Pool',
  'Garden',
  'Other'
];

export const ImageManagementModal: React.FC<ImageManagementModalProps> = ({
  isOpen,
  onClose,
  images
}) => {
  const [imageData, setImageData] = useState<ImageData[]>(
    images.map((url, index) => ({
      url,
      description: '',
      category: 'Other',
      isCover: index === 0
    }))
  );
  const [newImageUrl, setNewImageUrl] = useState('');

  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleUpdateImage = (index: number, field: keyof ImageData, value: string | boolean) => {
    setImageData(prev => {
      const updated = [...prev];
      if (field === 'isCover' && value === true) {
        // Unset other cover images
        updated.forEach(img => img.isCover = false);
      }
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleRemoveImage = (index: number) => {
    setImageData(prev => {
      const updated = prev.filter((_, i) => i !== index);
      // If removed image was cover and there are still images, make first one cover
      if (imageData[index].isCover && updated.length > 0) {
        updated[0].isCover = true;
      }
      return updated;
    });
    // Adjust selected index if needed
    if (selectedIndex >= imageData.length - 1) {
      setSelectedIndex(Math.max(0, imageData.length - 2));
    }
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      const newImage: ImageData = {
        url: newImageUrl.trim(),
        description: '',
        category: 'Other',
        isCover: imageData.length === 0
      };
      setImageData(prev => [...prev, newImage]);
      setNewImageUrl('');
    } else {
      // Mock add for demo
      const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
      const newImage: ImageData = {
        url: mockImage,
        description: '',
        category: 'Other',
        isCover: imageData.length === 0
      };
      setImageData(prev => [...prev, newImage]);
    }
  };

  const handleSave = () => {
    // In a real app, this would save the image data
    console.log('Saving image data:', imageData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle>Manage Property Images</DialogTitle>
          <DialogDescription>
            Add descriptions, categorize images, select a cover image, and manage your gallery
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
            {/* Image Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Images ({imageData.length})</h3>
                <Button onClick={handleAddImage} size="sm" variant="outline">
                  Add Image
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
                {imageData.map((img, index) => (
                  <div
                    key={index}
                    className={`relative aspect-video rounded-lg overflow-hidden cursor-pointer border-2 transition-all group ${
                      selectedIndex === index
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-transparent hover:border-muted'
                    }`}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <img
                      src={img.url}
                      alt={`Property ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveImage(index);
                      }}
                      className="absolute top-2 right-2 bg-danger text-danger-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    {img.isCover && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-primary text-primary-foreground flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          Cover
                        </Badge>
                      </div>
                    )}
                    {img.category !== 'Other' && (
                      <div className="absolute bottom-2 left-2">
                        <Badge variant="default" className="text-xs">
                          {img.category}
                        </Badge>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Image Details */}
            <div className="space-y-4 sticky top-0">
              <h3 className="font-semibold text-foreground">
                Image Details ({selectedIndex + 1}/{imageData.length})
              </h3>
              
              {imageData.length > 0 && (
                <>
                  {/* Preview */}
                  <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                    <img
                      src={imageData[selectedIndex].url}
                      alt={`Property ${selectedIndex + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Form */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Input
                        id="description"
                        placeholder="Add a description for this image"
                        value={imageData[selectedIndex].description}
                        onChange={(e) => handleUpdateImage(selectedIndex, 'description', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={imageData[selectedIndex].category}
                        onValueChange={(value) => handleUpdateImage(selectedIndex, 'category', value)}
                      >
                        <SelectTrigger id="category">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {imageCategories.map(cat => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="cover"
                        checked={imageData[selectedIndex].isCover}
                        onChange={(e) => handleUpdateImage(selectedIndex, 'isCover', e.target.checked)}
                        className="w-4 h-4 rounded border-border"
                      />
                      <Label htmlFor="cover" className="cursor-pointer">
                        Set as cover image
                      </Label>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 pt-4 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
