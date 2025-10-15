import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Property, propertyTypes } from '@/data/propertyData';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';

interface PropertyDetailsStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const PropertyDetailsStep: React.FC<PropertyDetailsStepProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Property Details</h2>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Property Name *</Label>
          <Input
            id="name"
            value={data.name || ''}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            placeholder="e.g., Sunset Beach Villa"
            required
          />
        </div>

        <div>
          <Label htmlFor="listingType">Listing Type *</Label>
          <Select
            value={data.listingType}
            onValueChange={(value: any) => onChange({ ...data, listingType: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="private_room">Private Room</SelectItem>
              <SelectItem value="entire_home">Entire Apartment/Home</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="propertyType">Property Type *</Label>
          <Select
            value={data.propertyType}
            onValueChange={(value: any) => onChange({ ...data, propertyType: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map(type => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="size">Property Size</Label>
            <Input
              id="size"
              type="number"
              value={data.propertySize || ''}
              onChange={(e) => onChange({ ...data, propertySize: parseInt(e.target.value) })}
              placeholder="1200"
            />
          </div>
          <div>
            <Label htmlFor="unit">Unit</Label>
            <Select
              value={data.propertySizeUnit || 'sqft'}
              onValueChange={(value) => onChange({ ...data, propertySizeUnit: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sqft">sq ft</SelectItem>
                <SelectItem value="sqm">sq m</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label>Occupancy</Label>
          <div className="flex items-center gap-4 mt-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => onChange({ ...data, occupancy: Math.max(1, (data.occupancy || 1) - 1) })}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="text-lg font-semibold w-12 text-center">{data.occupancy || 1}</span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => onChange({ ...data, occupancy: (data.occupancy || 1) + 1 })}
            >
              <Plus className="w-4 h-4" />
            </Button>
            <span className="text-sm text-muted-foreground">guests</span>
          </div>
        </div>
      </div>
    </div>
  );
};
