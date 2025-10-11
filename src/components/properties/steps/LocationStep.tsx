import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Property } from '@/data/propertyData';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface LocationStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const LocationStep: React.FC<LocationStepProps> = ({ data, onChange }) => {
  const location = data.location || { addressMode: 'full', city: '', state: '', country: 'USA' };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Location</h2>

      <div>
        <Label>Address Mode</Label>
        <RadioGroup
          value={location.addressMode}
          onValueChange={(value: 'full' | 'coordinates') =>
            onChange({ ...data, location: { ...location, addressMode: value } })
          }
          className="flex gap-4 mt-2"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="full" id="full" />
            <Label htmlFor="full">Full Address</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="coordinates" id="coordinates" />
            <Label htmlFor="coordinates">Coordinates</Label>
          </div>
        </RadioGroup>
      </div>

      {location.addressMode === 'full' ? (
        <div className="space-y-4">
          <div>
            <Label htmlFor="street">Street & Number</Label>
            <Input
              id="street"
              value={location.street || ''}
              onChange={(e) =>
                onChange({ ...data, location: { ...location, street: e.target.value } })
              }
              placeholder="123 Main Street"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={location.city}
                onChange={(e) =>
                  onChange({ ...data, location: { ...location, city: e.target.value } })
                }
                placeholder="Miami"
                required
              />
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Input
                id="state"
                value={location.state}
                onChange={(e) =>
                  onChange({ ...data, location: { ...location, state: e.target.value } })
                }
                placeholder="Florida"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="country">Country *</Label>
              <Input
                id="country"
                value={location.country}
                onChange={(e) =>
                  onChange({ ...data, location: { ...location, country: e.target.value } })
                }
                placeholder="USA"
                required
              />
            </div>
            <div>
              <Label htmlFor="zipCode">Zip Code</Label>
              <Input
                id="zipCode"
                value={location.zipCode || ''}
                onChange={(e) =>
                  onChange({ ...data, location: { ...location, zipCode: e.target.value } })
                }
                placeholder="33101"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="latitude">Latitude</Label>
            <Input
              id="latitude"
              type="number"
              step="0.000001"
              value={location.latitude || ''}
              onChange={(e) =>
                onChange({ ...data, location: { ...location, latitude: parseFloat(e.target.value) } })
              }
              placeholder="25.7617"
            />
          </div>
          <div>
            <Label htmlFor="longitude">Longitude</Label>
            <Input
              id="longitude"
              type="number"
              step="0.000001"
              value={location.longitude || ''}
              onChange={(e) =>
                onChange({ ...data, location: { ...location, longitude: parseFloat(e.target.value) } })
              }
              placeholder="-80.1918"
            />
          </div>
        </div>
      )}
    </div>
  );
};
