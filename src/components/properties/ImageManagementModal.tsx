import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Star, Loader2 } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { workingSupabaseService, WorkingPropertyData } from '@/lib/workingSupabaseService';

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
  propertyId: string;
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
  images,
  propertyId
}) => {
  const [imageData, setImageData] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch property data from Supabase when modal opens
  useEffect(() => {
    if (isOpen && propertyId) {
      fetchPropertyData();
    }
  }, [isOpen, propertyId]);

  const fetchPropertyData = async () => {
    setLoading(true);
    try {
      console.log('ImageManagementModal: Fetching property data for ID:', propertyId);
      const result = await workingSupabaseService.getPropertyById(propertyId);
      
      if (result.success && result.property) {
        const property = result.property;
        console.log('ImageManagementModal: Fetched property data:', property);
        
        // Transform the data to match our ImageData interface
        const supabaseImages = property.images ? property.images.split(',') : [];
        const descriptions = property.image_descriptions ? property.image_descriptions.split(',') : [];
        const categories = property.image_categories ? property.image_categories.split(',') : [];
        
        const transformedImageData: ImageData[] = supabaseImages.map((url, index) => {
          return {
            url,
            description: descriptions[index] || '',
            category: categories[index] || 'Other',
            isCover: property.cover_image === url
          };
        });
        
        console.log('ImageManagementModal: Transformed image data:', transformedImageData);
        setImageData(transformedImageData);
      } else {
        console.error('ImageManagementModal: Failed to fetch property:', result.error);
        // Fallback to default data - use images prop
        setImageData(images.map((url, index) => ({
          url,
          description: '',
          category: 'Other',
          isCover: index === 0
        })));
      }
    } catch (error) {
      console.error('ImageManagementModal: Error fetching property data:', error);
      // Fallback to default data - use images prop as last resort
      setImageData(images.map((url, index) => ({
        url,
        description: '',
        category: 'Other',
        isCover: index === 0
      })));
    } finally {
      setLoading(false);
    }
  };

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

  const handleRemoveImage = async (index: number) => {
    const imageToRemove = imageData[index];
    
    try {
      console.log('ImageManagementModal: Removing image:', imageToRemove.url);
      
      // Delete from Supabase Storage
      const deleteResult = await workingSupabaseService.deleteImage(imageToRemove.url);
      
      if (deleteResult.success) {
        console.log('ImageManagementModal: Image deleted from Storage successfully');
        
        // Update local state
        setImageData(prev => {
          const updated = prev.filter((_, i) => i !== index);
          // If removed image was cover and there are still images, make first one cover
          if (imageToRemove.isCover && updated.length > 0) {
            updated[0].isCover = true;
          }
          return updated;
        });
        
        // Adjust selected index if needed
        if (selectedIndex >= imageData.length - 1) {
          setSelectedIndex(Math.max(0, imageData.length - 2));
        }
        
        // Save the updated image data to database (without closing modal)
        await saveImageData();
        
      } else {
        console.error('ImageManagementModal: Failed to delete image from Storage:', deleteResult.error);
        // You might want to show a toast error here
      }
    } catch (error) {
      console.error('ImageManagementModal: Error removing image:', error);
      // You might want to show a toast error here
    }
  };

  const handleAddImage = () => {
    // Trigger file input
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const file = files[0];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        console.error('Please select an image file');
        return;
      }

      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        console.error('File size must be less than 10MB');
        return;
      }

      console.log('ImageManagementModal: Uploading file:', file.name);
      
      // Upload to Supabase Storage
      const uploadResult = await workingSupabaseService.uploadImage(file);
      
      if (uploadResult.success && uploadResult.url) {
        console.log('ImageManagementModal: File uploaded successfully:', uploadResult.url);
        
        // Add to image data
        const newImage: ImageData = {
          url: uploadResult.url,
          description: '',
          category: 'Other',
          isCover: imageData.length === 0
        };
        
        setImageData(prev => [...prev, newImage]);
        
        // Clear file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        console.error('ImageManagementModal: Failed to upload file:', uploadResult.error);
      }
    } catch (error) {
      console.error('ImageManagementModal: Error uploading file:', error);
    } finally {
      setUploading(false);
    }
  };

  // Save image data without closing modal (for automatic saves)
  const saveImageData = async () => {
    try {
      console.log('ImageManagementModal: Auto-saving image data:', imageData);
      
      // Prepare the data for Supabase
      const images = imageData.map(img => img.url).join(',');
      const descriptions = imageData.map(img => img.description).join(',');
      const categories = imageData.map(img => img.category).join(',');
      const coverImage = imageData.find(img => img.isCover)?.url || '';
      
      console.log('ImageManagementModal: Auto-saving to Supabase:', {
        images,
        descriptions,
        categories,
        coverImage
      });
      
      // Update the property in Supabase
      const result = await workingSupabaseService.updateProperty(propertyId, {
        images,
        image_descriptions: descriptions,
        image_categories: categories,
        cover_image: coverImage
      });
      
      if (result.success) {
        console.log('ImageManagementModal: Successfully auto-saved image data');
      } else {
        console.error('ImageManagementModal: Failed to auto-save image data:', result.error);
      }
    } catch (error) {
      console.error('ImageManagementModal: Error auto-saving image data:', error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      console.log('Saving image data:', imageData);
      
      // Prepare the data for Supabase
      const images = imageData.map(img => img.url).join(',');
      const descriptions = imageData.map(img => img.description).join(',');
      const categories = imageData.map(img => img.category).join(',');
      const coverImage = imageData.find(img => img.isCover)?.url || '';
      
      console.log('ImageManagementModal: Saving to Supabase:', {
        images,
        descriptions,
        categories,
        coverImage
      });
      
      // Update the property in Supabase
      const result = await workingSupabaseService.updateProperty(propertyId, {
        images,
        image_descriptions: descriptions,
        image_categories: categories,
        cover_image: coverImage
      });
      
      if (result.success) {
        console.log('ImageManagementModal: Successfully saved image data');
        onClose();
      } else {
        console.error('ImageManagementModal: Failed to save image data:', result.error);
        // You might want to show a toast error here
      }
    } catch (error) {
      console.error('ImageManagementModal: Error saving image data:', error);
      // You might want to show a toast error here
    } finally {
      setSaving(false);
    }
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
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Loading image data...</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
            {/* Image Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Images ({imageData.length})</h3>
                <Button onClick={handleAddImage} size="sm" variant="outline" disabled={uploading}>
                  {uploading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    'Add Image'
                  )}
                </Button>
              </div>
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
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
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 pt-4 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
