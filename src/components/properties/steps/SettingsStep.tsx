import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Property } from '@/data/propertyData';
import { X } from 'lucide-react';

interface SettingsStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const SettingsStep: React.FC<SettingsStepProps> = ({ data, onChange }) => {
  const [tagInput, setTagInput] = useState('');
  const tags = data.tags || [];

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      onChange({ ...data, tags: [...tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange({ ...data, tags: tags.filter(tag => tag !== tagToRemove) });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Settings</h2>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Active Status</Label>
            <p className="text-sm text-muted-foreground">
              {data.status === 'listed' ? 'Property is listed and visible' : 'Property is unlisted and hidden'}
            </p>
          </div>
          <Switch
            checked={data.status === 'listed'}
            onCheckedChange={(checked) => onChange({ ...data, status: checked ? 'listed' : 'unlisted' })}
          />
        </div>

        <div>
          <Label htmlFor="nickname">Nickname (Optional)</Label>
          <Input
            id="nickname"
            value={data.nickname || ''}
            onChange={(e) => onChange({ ...data, nickname: e.target.value })}
            placeholder="e.g., Beachfront Paradise"
          />
          <p className="text-sm text-muted-foreground mt-1">
            Internal name for easy identification
          </p>
        </div>

        <div>
          <Label htmlFor="tags">Tags</Label>
          <div className="flex gap-2 mb-2">
            <Input
              id="tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter tag and press Enter"
            />
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Add tags to categorize and filter properties
          </p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  <span>{tag}</span>
                  <button
                    onClick={() => removeTag(tag)}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
