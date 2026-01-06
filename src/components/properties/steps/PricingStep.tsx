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
            <Label>Weekday Price ({pricing.currency})</Label>
            <Input 
              type="text" 
              value={pricing.weekdayPrice ? `${pricing.currency} ${pricing.weekdayPrice.toLocaleString()}` : ''}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '' || parseInt(value) >= 0) {
                  onChange({ ...data, pricing: { ...pricing, weekdayPrice: value === '' ? 0 : parseInt(value) || 0 } });
                }
              }}
              onBlur={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '') {
                  onChange({ ...data, pricing: { ...pricing, weekdayPrice: 0 } });
                }
              }}
              placeholder={`${pricing.currency} 0`}
            />
          </div>
          <div>
            <Label>Weekend Price ({pricing.currency})</Label>
            <Input 
              type="text" 
              value={pricing.weekendPrice ? `${pricing.currency} ${pricing.weekendPrice.toLocaleString()}` : ''}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '' || parseInt(value) >= 0) {
                  onChange({ ...data, pricing: { ...pricing, weekendPrice: value === '' ? 0 : parseInt(value) || 0 } });
                }
              }}
              onBlur={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '') {
                  onChange({ ...data, pricing: { ...pricing, weekendPrice: 0 } });
                }
              }}
              placeholder={`${pricing.currency} 0`}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Cleaning Fee ({pricing.currency})</Label>
            <Input 
              type="text" 
              value={pricing.cleaningFee ? `${pricing.currency} ${pricing.cleaningFee.toLocaleString()}` : ''}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '' || parseInt(value) >= 0) {
                  onChange({ ...data, pricing: { ...pricing, cleaningFee: value === '' ? 0 : parseInt(value) || 0 } });
                }
              }}
              onBlur={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '') {
                  onChange({ ...data, pricing: { ...pricing, cleaningFee: 0 } });
                }
              }}
              placeholder={`${pricing.currency} 0`}
            />
          </div>
          <div>
            <Label>Security Deposit ({pricing.currency})</Label>
            <Input 
              type="text" 
              value={pricing.securityDeposit ? `${pricing.currency} ${pricing.securityDeposit.toLocaleString()}` : ''}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '' || parseInt(value) >= 0) {
                  onChange({ ...data, pricing: { ...pricing, securityDeposit: value === '' ? 0 : parseInt(value) || 0 } });
                }
              }}
              onBlur={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value === '') {
                  onChange({ ...data, pricing: { ...pricing, securityDeposit: 0 } });
                }
              }}
              placeholder={`${pricing.currency} 0`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
