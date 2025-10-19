import React, { useState } from 'react';
import { Property } from '@/data/propertyData';
import { Upload, X, Image as ImageIcon, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ImageData {
  url: string;
  description: string;
  category: string;
  isCover: boolean;
}

interface ImagesStepEnhancedProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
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

export const ImagesStepEnhanced: React.FC<ImagesStepEnhancedProps> = ({ data, onChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [imageData, setImageData] = useState<ImageData[]>(
    (data.images || []).map((url, index) => ({
      url,
      description: '',
      category: 'Other',
      isCover: index === 0
    }))
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addNewImage();
  };

  const addNewImage = () => {
    const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
    const newImageData: ImageData = {
      url: mockImage,
      description: '',
      category: 'Other',
      isCover: imageData.length === 0
    };
    const updatedImageData = [...imageData, newImageData];
    setImageData(updatedImageData);
    onChange({ ...data, images: updatedImageData.map(img => img.url) });
  };

  const removeImage = (index: number) => {
    const newImageData = imageData.filter((_, i) => i !== index);
    // If removed image was cover, make first image the cover
    if (imageData[index].isCover && newImageData.length > 0) {
      newImageData[0].isCover = true;
    }
    setImageData(newImageData);
    onChange({ ...data, images: newImageData.map(img => img.url) });
    if (selectedIndex === index) {
      setSelectedIndex(null);
    }
  };

  const updateImageData = (index: number, field: keyof ImageData, value: string | boolean) => {
    const updatedData = [...imageData];
    if (field === 'isCover' && value === true) {
      // Unset other cover images
      updatedData.forEach(img => img.isCover = false);
    }
    updatedData[index] = { ...updatedData[index], [field]: value };
    setImageData(updatedData);
    onChange({ ...data, images: updatedData.map(img => img.url) });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Images</h2>

      <div
        className={`border-2 border-dashed rounded-lg p-8 md:p-12 text-center transition-colors ${
          isDragging ? 'border-primary bg-primary/5' : 'border-border'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground mb-4">Drag & drop images or click to browse</p>
        <Button onClick={addNewImage} variant="default">
          <ImageIcon className="w-4 h-4 mr-2" />
          Upload Images
        </Button>
        <p className="text-sm text-muted-foreground mt-4">Supported: JPG, PNG (max 10MB each)</p>
      </div>

      {imageData.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">
              Uploaded Images ({imageData.length})
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setImageData([]);
                onChange({ ...data, images: [] });
              }}
            >
              Clear All
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {imageData.map((image, index) => (
              <div key={index} className="relative group border border-border rounded-lg overflow-hidden">
                <div className="aspect-video bg-muted">
                  <img
                    src={image.url}
                    alt={`Property ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-danger text-danger-foreground rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
                {image.isCover && (
                  <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Cover
                  </div>
                )}
                
                <div className="p-3 space-y-2 bg-card">
                  <div className="space-y-1">
                    <Label htmlFor={`desc-${index}`} className="text-xs">Description</Label>
                    <Input
                      id={`desc-${index}`}
                      placeholder="Add description..."
                      value={image.description}
                      onChange={(e) => updateImageData(index, 'description', e.target.value)}
                      className="h-8 text-sm"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <Label htmlFor={`cat-${index}`} className="text-xs">Category</Label>
                    <Select
                      value={image.category}
                      onValueChange={(value) => updateImageData(index, 'category', value)}
                    >
                      <SelectTrigger id={`cat-${index}`} className="h-8 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {imageCategories.map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id={`cover-${index}`}
                      checked={image.isCover}
                      onChange={(e) => updateImageData(index, 'isCover', e.target.checked)}
                      className="w-4 h-4 rounded border-border"
                    />
                    <Label htmlFor={`cover-${index}`} className="cursor-pointer text-xs">
                      Set as cover image
                    </Label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
