import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Property } from '@/data/propertyData';

interface PoliciesStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const PoliciesStep: React.FC<PoliciesStepProps> = ({ data, onChange }) => {
  const policies = data.policies || { checkIn: { startTime: '15:00', endTime: '22:00', autoBlockBefore: false }, checkOut: { time: '11:00', autoBlockAfter: false }, arrival: { entryMethod: 'Door code' }, houseRules: { suitableForChildren: true, suitableForInfants: false, allowPets: false, allowSmoking: false, allowParties: false, quietTime: true, minGuestAge: 18 }, cancellation: { type: 'flexible', fee: 'first_night', applyToManual: true } };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Policies</h2>
      
      <div className="space-y-4">
        <h3 className="font-semibold">Check-in/Check-out</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Check-in Start</Label>
            <Input type="time" value={policies.checkIn.startTime} onChange={(e) => onChange({ ...data, policies: { ...policies, checkIn: { ...policies.checkIn, startTime: e.target.value } } })} />
          </div>
          <div>
            <Label>Check-out Time</Label>
            <Input type="time" value={policies.checkOut.time} onChange={(e) => onChange({ ...data, policies: { ...policies, checkOut: { ...policies.checkOut, time: e.target.value } } })} />
          </div>
        </div>

        <h3 className="font-semibold mt-6">House Rules</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Allow Children</Label>
            <Switch checked={policies.houseRules.suitableForChildren} onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, suitableForChildren: checked } } })} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Allow Pets</Label>
            <Switch checked={policies.houseRules.allowPets} onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, allowPets: checked } } })} />
          </div>
        </div>
      </div>
    </div>
  );
};
