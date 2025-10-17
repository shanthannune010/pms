import React, { useState } from 'react';
import { Property } from '@/data/propertyData';
import { Upload, X, Image as ImageIcon, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/common/Badge';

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
    const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
    const newImageData = [...imageData, {
      url: mockImage,
      description: '',
      category: 'Other',
      isCover: imageData.length === 0
    }];
    setImageData(newImageData);
    onChange({ ...data, images: newImageData.map(img => img.url) });
  };

  const handleFileSelect = () => {
    const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
    const newImageData = [...imageData, {
      url: mockImage,
      description: '',
      category: 'Other',
      isCover: imageData.length === 0
    }];
    setImageData(newImageData);
    onChange({ ...data, images: newImageData.map(img => img.url) });
  };

  const removeImage = (index: number) => {
    const newImageData = imageData.filter((_, i) => i !== index);
    // If we removed the cover image and there are images left, set first as cover
    if (imageData[index].isCover && newImageData.length > 0) {
      newImageData[0].isCover = true;
    }
    setImageData(newImageData);
    onChange({ ...data, images: newImageData.map(img => img.url) });
    if (selectedIndex === index) {
      setSelectedIndex(null);
    }
  };

  const handleUpdateImage = (index: number, field: keyof ImageData, value: string | boolean) => {
    const updated = [...imageData];
    if (field === 'isCover' && value === true) {
      updated.forEach(img => img.isCover = false);
    }
    updated[index] = { ...updated[index], [field]: value };
    setImageData(updated);
    onChange({ ...data, images: updated.map(img => img.url) });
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
        <Button onClick={handleFileSelect} variant="default">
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
                setSelectedIndex(null);
              }}
            >
              Clear All
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Images Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto">
              {imageData.map((image, index) => (
                <div 
                  key={index} 
                  className={`relative group cursor-pointer border-2 rounded-lg overflow-hidden transition-all ${
                    selectedIndex === index 
                      ? 'border-primary ring-2 ring-primary/20' 
                      : 'border-transparent hover:border-muted'
                  }`}
                  onClick={() => setSelectedIndex(index)}
                >
                  <div className="aspect-video bg-muted">
                    <img
                      src={image.url}
                      alt={`Property ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(index);
                    }}
                    className="absolute top-2 right-2 bg-danger text-danger-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {image.isCover && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-primary text-primary-foreground flex items-center gap-1 text-xs">
                        <Star className="w-3 h-3 fill-current" />
                        Cover
                      </Badge>
                    </div>
                  )}
                  {image.category !== 'Other' && (
                    <div className="absolute bottom-2 left-2">
                      <Badge variant="default" className="text-xs">
                        {image.category}
                      </Badge>
                    </div>
                  )}
                  {image.description && (
                    <div className="absolute bottom-2 right-2">
                      <Badge variant="default" className="text-xs">
                        📝
                      </Badge>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Image Details Panel */}
            {selectedIndex !== null && (
              <div className="space-y-4 p-4 border border-border rounded-lg bg-card">
                <h4 className="font-semibold text-foreground">
                  Image Details ({selectedIndex + 1}/{imageData.length})
                </h4>
                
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
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};