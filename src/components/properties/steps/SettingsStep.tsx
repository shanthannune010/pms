import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Property } from '@/data/propertyData';

interface SettingsStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const SettingsStep: React.FC<SettingsStepProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Settings</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Active Status</Label>
          <Switch checked={data.status === 'listed'} onCheckedChange={(checked) => onChange({ ...data, status: checked ? 'listed' : 'unlisted' })} />
        </div>
        <div>
          <Label>Nickname</Label>
          <Input value={data.nickname || ''} onChange={(e) => onChange({ ...data, nickname: e.target.value })} placeholder="Optional property nickname" />
        </div>
      </div>
    </div>
  );
};
