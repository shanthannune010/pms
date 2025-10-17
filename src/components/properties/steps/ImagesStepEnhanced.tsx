import React, { useState } from 'react';
import { Property } from '@/data/propertyData';
import { Upload, X, Image as ImageIcon, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ImageMetadata {
  url: string;
  description: string;
  category: string;
  isCover: boolean;
}

interface ImagesStepProps {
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

export const ImagesStep: React.FC<ImagesStepProps> = ({ data, onChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [imageMetadata, setImageMetadata] = useState<ImageMetadata[]>(
    (data.images || []).map((url, index) => ({
      url,
      description: '',
      category: 'Other',
      isCover: index === 0
    }))
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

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
    // Simulated file handling
    const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
    const newMetadata: ImageMetadata = {
      url: mockImage,
      description: '',
      category: 'Other',
      isCover: imageMetadata.length === 0
    };
    const updatedMetadata = [...imageMetadata, newMetadata];
    setImageMetadata(updatedMetadata);
    onChange({ ...data, images: updatedMetadata.map(m => m.url) });
  };

  const handleFileSelect = () => {
    // Simulated file handling
    const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
    const newMetadata: ImageMetadata = {
      url: mockImage,
      description: '',
      category: 'Other',
      isCover: imageMetadata.length === 0
    };
    const updatedMetadata = [...imageMetadata, newMetadata];
    setImageMetadata(updatedMetadata);
    onChange({ ...data, images: updatedMetadata.map(m => m.url) });
  };

  const removeImage = (index: number) => {
    const updatedMetadata = imageMetadata.filter((_, i) => i !== index);
    // If removing cover image, make first image the cover
    if (imageMetadata[index].isCover && updatedMetadata.length > 0) {
      updatedMetadata[0].isCover = true;
    }
    setImageMetadata(updatedMetadata);
    onChange({ ...data, images: updatedMetadata.map(m => m.url) });
    if (selectedImageIndex === index) {
      setSelectedImageIndex(null);
    }
  };

  const updateImageMetadata = (index: number, field: keyof ImageMetadata, value: string | boolean) => {
    const updatedMetadata = [...imageMetadata];
    if (field === 'isCover' && value === true) {
      // Unset other cover images
      updatedMetadata.forEach(img => img.isCover = false);
    }
    updatedMetadata[index] = { ...updatedMetadata[index], [field]: value };
    setImageMetadata(updatedMetadata);
  };

  return (
    <div className="space-y-6 w-full">
      <h2 className="text-2xl font-bold text-foreground">Images</h2>

      <div
        className={`border-2 border-dashed rounded-lg p-8 sm:p-12 text-center transition-colors ${
          isDragging ? 'border-primary bg-primary/5' : 'border-border'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground mb-4 text-sm sm:text-base">Drag & drop images or click to browse</p>
        <Button onClick={handleFileSelect} variant="default" size="sm">
          <ImageIcon className="w-4 h-4 mr-2" />
          Upload Images
        </Button>
        <p className="text-xs sm:text-sm text-muted-foreground mt-4">Supported: JPG, PNG (max 10MB each)</p>
      </div>

      {imageMetadata.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">
              Uploaded Images ({imageMetadata.length})
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setImageMetadata([]);
                onChange({ ...data, images: [] });
              }}
            >
              Clear All
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
            {imageMetadata.map((metadata, index) => (
              <div key={index} className="space-y-3 p-4 border border-border rounded-lg bg-card">
                <div className="relative group">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                      src={metadata.url}
                      alt={`Property ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-danger text-danger-foreground rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {metadata.isCover && (
                    <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      Cover
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor={`description-${index}`} className="text-xs">Description</Label>
                    <Input
                      id={`description-${index}`}
                      placeholder="Add description"
                      value={metadata.description}
                      onChange={(e) => updateImageMetadata(index, 'description', e.target.value)}
                      className="text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor={`category-${index}`} className="text-xs">Category</Label>
                    <Select
                      value={metadata.category}
                      onValueChange={(value) => updateImageMetadata(index, 'category', value)}
                    >
                      <SelectTrigger id={`category-${index}`} className="text-sm">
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
                      id={`cover-${index}`}
                      checked={metadata.isCover}
                      onChange={(e) => updateImageMetadata(index, 'isCover', e.target.checked)}
                      className="w-4 h-4 rounded border-border"
                    />
                    <Label htmlFor={`cover-${index}`} className="cursor-pointer text-sm">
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
