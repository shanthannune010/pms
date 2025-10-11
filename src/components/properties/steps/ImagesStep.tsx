import React from 'react';
import { Property } from '@/data/propertyData';
import { Upload } from 'lucide-react';

interface ImagesStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const ImagesStep: React.FC<ImagesStepProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Images</h2>
      <div className="border-2 border-dashed border-border rounded-lg p-12 text-center">
        <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground">Drag & drop images or click to browse</p>
        <p className="text-sm text-muted-foreground mt-2">Supported: JPG, PNG (max 10MB each)</p>
      </div>
    </div>
  );
};
