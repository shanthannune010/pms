import React, { useState } from 'react';
import { Property } from '@/data/propertyData';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImagesStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const ImagesStep: React.FC<ImagesStepProps> = ({ data, onChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const images = data.images || [];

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
    // Simulated file handling - in real app would process files
    const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
    onChange({ ...data, images: [...images, mockImage] });
  };

  const handleFileSelect = () => {
    // Simulated file handling
    const mockImage = `https://images.unsplash.com/photo-${Date.now()}?w=800&h=600&fit=crop`;
    onChange({ ...data, images: [...images, mockImage] });
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onChange({ ...data, images: newImages });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Images</h2>

      <div
        className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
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

      {images.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">
              Uploaded Images ({images.length})
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onChange({ ...data, images: [] })}
            >
              Clear All
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                  <img
                    src={image}
                    alt={`Property ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-danger text-danger-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
                {index === 0 && (
                  <div className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                    Cover
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
