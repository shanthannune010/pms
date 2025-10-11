import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Property } from '@/data/propertyData';

interface PoliciesStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const PoliciesStep: React.FC<PoliciesStepProps> = ({ data, onChange }) => {
  const policies = data.policies || {
    checkIn: { startTime: '15:00', endTime: '22:00', autoBlockBefore: false, earlyCheckInTime: '', doorCode: '', lockCode: '' },
    checkOut: { time: '11:00', autoBlockAfter: false, lateCheckOutTime: '' },
    arrival: { entryMethod: 'Door code', backupEntryMethod: '', additionalInstructions: '', luggageStorage: '', checkoutInstructions: '' },
    houseRules: { suitableForChildren: true, suitableForInfants: false, allowPets: false, allowSmoking: false, allowParties: false, quietTime: true, minGuestAge: 18, additionalRules: '' },
    cancellation: { type: 'flexible', fee: 'first_night', applyToManual: true },
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-foreground">Policies</h2>

      {/* Check-in Policies */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Check-in Policies</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="check-in-start">Check-in Start Time</Label>
              <Input
                id="check-in-start"
                type="time"
                value={policies.checkIn.startTime}
                onChange={(e) => onChange({ ...data, policies: { ...policies, checkIn: { ...policies.checkIn, startTime: e.target.value } } })}
              />
            </div>
            <div>
              <Label htmlFor="check-in-end">Check-in End Time</Label>
              <Input
                id="check-in-end"
                type="time"
                value={policies.checkIn.endTime}
                onChange={(e) => onChange({ ...data, policies: { ...policies, checkIn: { ...policies.checkIn, endTime: e.target.value } } })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Automatically block night before</Label>
              <Switch
                checked={policies.checkIn.autoBlockBefore}
                onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, checkIn: { ...policies.checkIn, autoBlockBefore: checked } } })}
              />
            </div>
            {policies.checkIn.autoBlockBefore && (
              <div>
                <Label htmlFor="early-checkin">When check-in time is earlier than</Label>
                <Input
                  id="early-checkin"
                  type="time"
                  value={policies.checkIn.earlyCheckInTime || ''}
                  onChange={(e) => onChange({ ...data, policies: { ...policies, checkIn: { ...policies.checkIn, earlyCheckInTime: e.target.value } } })}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="door-code">Door Code (Optional)</Label>
              <Input
                id="door-code"
                value={policies.checkIn.doorCode || ''}
                onChange={(e) => onChange({ ...data, policies: { ...policies, checkIn: { ...policies.checkIn, doorCode: e.target.value } } })}
                placeholder="Enter door code"
              />
            </div>
            <div>
              <Label htmlFor="lock-code">Lock Code (Optional)</Label>
              <Input
                id="lock-code"
                value={policies.checkIn.lockCode || ''}
                onChange={(e) => onChange({ ...data, policies: { ...policies, checkIn: { ...policies.checkIn, lockCode: e.target.value } } })}
                placeholder="Enter lock code"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Check-out Policies */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Check-out Policies</h3>
        
        <div>
          <Label htmlFor="checkout-time">Check-out Time</Label>
          <Input
            id="checkout-time"
            type="time"
            value={policies.checkOut.time}
            onChange={(e) => onChange({ ...data, policies: { ...policies, checkOut: { ...policies.checkOut, time: e.target.value } } })}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Automatically block night after</Label>
            <Switch
              checked={policies.checkOut.autoBlockAfter}
              onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, checkOut: { ...policies.checkOut, autoBlockAfter: checked } } })}
            />
          </div>
          {policies.checkOut.autoBlockAfter && (
            <div>
              <Label htmlFor="late-checkout">When check-out time is later than</Label>
              <Input
                id="late-checkout"
                type="time"
                value={policies.checkOut.lateCheckOutTime || ''}
                onChange={(e) => onChange({ ...data, policies: { ...policies, checkOut: { ...policies.checkOut, lateCheckOutTime: e.target.value } } })}
              />
            </div>
          )}
        </div>
      </div>

      {/* Arrival Instructions */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Arrival Instructions</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="entry-method">Entry Method</Label>
            <Select
              value={policies.arrival.entryMethod}
              onValueChange={(value) => onChange({ ...data, policies: { ...policies, arrival: { ...policies.arrival, entryMethod: value } } })}
            >
              <SelectTrigger id="entry-method">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Keys at reception">Keys at reception</SelectItem>
                <SelectItem value="Keys in lock box">Keys in lock box</SelectItem>
                <SelectItem value="Door code">Door code</SelectItem>
                <SelectItem value="Someone will meet guest">Someone will meet guest</SelectItem>
                <SelectItem value="Others">Others</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="backup-entry">Backup Entry Method</Label>
            <Select
              value={policies.arrival.backupEntryMethod || ''}
              onValueChange={(value) => onChange({ ...data, policies: { ...policies, arrival: { ...policies.arrival, backupEntryMethod: value } } })}
            >
              <SelectTrigger id="backup-entry">
                <SelectValue placeholder="Select backup method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Keys at reception">Keys at reception</SelectItem>
                <SelectItem value="Keys in lock box">Keys in lock box</SelectItem>
                <SelectItem value="Door code">Door code</SelectItem>
                <SelectItem value="Someone will meet guest">Someone will meet guest</SelectItem>
                <SelectItem value="Others">Others</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="additional-instructions">Additional Instructions</Label>
          <Textarea
            id="additional-instructions"
            value={policies.arrival.additionalInstructions || ''}
            onChange={(e) => onChange({ ...data, policies: { ...policies, arrival: { ...policies.arrival, additionalInstructions: e.target.value } } })}
            placeholder="Enter any additional arrival instructions"
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="luggage-storage">Luggage Storage (Optional)</Label>
            <Input
              id="luggage-storage"
              value={policies.arrival.luggageStorage || ''}
              onChange={(e) => onChange({ ...data, policies: { ...policies, arrival: { ...policies.arrival, luggageStorage: e.target.value } } })}
              placeholder="Luggage storage details"
            />
          </div>
          <div>
            <Label htmlFor="checkout-instructions">Check-out Instructions (Optional)</Label>
            <Input
              id="checkout-instructions"
              value={policies.arrival.checkoutInstructions || ''}
              onChange={(e) => onChange({ ...data, policies: { ...policies, arrival: { ...policies.arrival, checkoutInstructions: e.target.value } } })}
              placeholder="Check-out instructions"
            />
          </div>
        </div>
      </div>

      {/* House Rules */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">House Rules</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Suitable for children (2-12 years)</Label>
            <Switch
              checked={policies.houseRules.suitableForChildren}
              onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, suitableForChildren: checked } } })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label>Suitable for infants (under 2 years)</Label>
            <Switch
              checked={policies.houseRules.suitableForInfants}
              onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, suitableForInfants: checked } } })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label>Allow pets</Label>
            <Switch
              checked={policies.houseRules.allowPets}
              onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, allowPets: checked } } })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label>Allow smoking</Label>
            <Switch
              checked={policies.houseRules.allowSmoking}
              onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, allowSmoking: checked } } })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label>Allow parties or events</Label>
            <Switch
              checked={policies.houseRules.allowParties}
              onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, allowParties: checked } } })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label>Quiet time</Label>
            <Switch
              checked={policies.houseRules.quietTime}
              onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, quietTime: checked } } })}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="min-guest-age">Primary Guest's Minimum Age</Label>
          <Input
            id="min-guest-age"
            type="number"
            value={policies.houseRules.minGuestAge}
            onChange={(e) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, minGuestAge: parseInt(e.target.value) || 18 } } })}
            min={0}
          />
        </div>

        <div>
          <Label htmlFor="additional-rules">Additional House Rules (Optional)</Label>
          <Textarea
            id="additional-rules"
            value={policies.houseRules.additionalRules || ''}
            onChange={(e) => onChange({ ...data, policies: { ...policies, houseRules: { ...policies.houseRules, additionalRules: e.target.value } } })}
            placeholder="Enter any additional house rules"
            rows={3}
          />
        </div>
      </div>

      {/* Cancellation Policy */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Cancellation Policy</h3>
        
        <div className="flex items-center justify-between">
          <Label>Applicable for Manual Reservations</Label>
          <Switch
            checked={policies.cancellation.applyToManual}
            onCheckedChange={(checked) => onChange({ ...data, policies: { ...policies, cancellation: { ...policies.cancellation, applyToManual: checked } } })}
          />
        </div>

        <div>
          <Label htmlFor="policy-type">Policy Type</Label>
          <Select
            value={policies.cancellation.type}
            onValueChange={(value: any) => onChange({ ...data, policies: { ...policies, cancellation: { ...policies.cancellation, type: value } } })}
          >
            <SelectTrigger id="policy-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="free">Free (Until 2 PM on arrival)</SelectItem>
              <SelectItem value="flexible">Flexible (1 day prior)</SelectItem>
              <SelectItem value="semi_flexible">Semi-Flexible (2 days)</SelectItem>
              <SelectItem value="semi_moderate">Semi-Moderate (5 days)</SelectItem>
              <SelectItem value="moderate">Moderate (7 days)</SelectItem>
              <SelectItem value="firm">Firm (14 days)</SelectItem>
              <SelectItem value="semi_strict">Semi-Strict (30 days)</SelectItem>
              <SelectItem value="strict">Strict (60 days)</SelectItem>
              <SelectItem value="super_strict">Super Strict (90 days)</SelectItem>
              <SelectItem value="non_refundable">Non-Refundable</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="cancellation-fee">Cancellation Fee</Label>
          <Select
            value={policies.cancellation.fee}
            onValueChange={(value: any) => onChange({ ...data, policies: { ...policies, cancellation: { ...policies.cancellation, fee: value } } })}
          >
            <SelectTrigger id="cancellation-fee">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="total">Total price</SelectItem>
              <SelectItem value="50_percent">50% of total price</SelectItem>
              <SelectItem value="first_night">First night charge</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};
