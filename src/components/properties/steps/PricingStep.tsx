import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Property } from '@/data/propertyData';

interface PricingStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const PricingStep: React.FC<PricingStepProps> = ({ data, onChange }) => {
  const pricing = data.pricing || { weekdayPrice: 100, weekendPrice: 150, cleaningFee: 50, cleaningFeeType: 'per_night', extraPersonFee: 20, securityDeposit: 200, weeklyDiscount: 0, monthlyDiscount: 0, markupMarkdown: 0, currency: 'USD' };
  const availability = data.availability || { minStay: 1, maxStay: 30, bookingCategory: 'instant' };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Pricing & Availability</h2>
      
      <div className="space-y-4">
        <h3 className="font-semibold">Availability</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Min Stay (nights)</Label>
            <Input type="number" value={availability.minStay} onChange={(e) => onChange({ ...data, availability: { ...availability, minStay: parseInt(e.target.value) } })} />
          </div>
          <div>
            <Label>Max Stay (nights)</Label>
            <Input type="number" value={availability.maxStay} onChange={(e) => onChange({ ...data, availability: { ...availability, maxStay: parseInt(e.target.value) } })} />
          </div>
        </div>

        <h3 className="font-semibold mt-6">Base Pricing</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Weekday Price</Label>
            <Input type="number" value={pricing.weekdayPrice} onChange={(e) => onChange({ ...data, pricing: { ...pricing, weekdayPrice: parseInt(e.target.value) } })} />
          </div>
          <div>
            <Label>Weekend Price</Label>
            <Input type="number" value={pricing.weekendPrice} onChange={(e) => onChange({ ...data, pricing: { ...pricing, weekendPrice: parseInt(e.target.value) } })} />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Cleaning Fee</Label>
            <Input type="number" value={pricing.cleaningFee} onChange={(e) => onChange({ ...data, pricing: { ...pricing, cleaningFee: parseInt(e.target.value) } })} />
          </div>
          <div>
            <Label>Security Deposit</Label>
            <Input type="number" value={pricing.securityDeposit} onChange={(e) => onChange({ ...data, pricing: { ...pricing, securityDeposit: parseInt(e.target.value) } })} />
          </div>
        </div>
      </div>
    </div>
  );
};
