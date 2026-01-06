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

          <div>
            <Label htmlFor="landmark">Landmark (Optional)</Label>
            <Input
              id="landmark"
              value={location.landmark || ''}
              onChange={(e) =>
                onChange({ ...data, location: { ...location, landmark: e.target.value } })
              }
              placeholder="Near Central Park, Next to Starbucks, etc."
            />
          </div>

          {/* Map Preview */}
          <div className="mt-4">
            <Label>Map Preview</Label>
            <div className="mt-2 aspect-video bg-muted rounded-lg border border-border overflow-hidden">
              {location.latitude && location.longitude ? (
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'}&q=${location.latitude},${location.longitude}`}
                />
              ) : location.city && location.state ? (
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'}&q=${encodeURIComponent(`${location.street || ''} ${location.city}, ${location.state} ${location.zipCode || ''}`.trim())}`}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm">Enter address to view map</p>
                    {location.city && location.state && (
                      <p className="text-xs mt-1">{location.city}, {location.state}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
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

          {/* Map Preview for Coordinates */}
          <div>
            <Label>Map Preview</Label>
            <div className="mt-2 aspect-video bg-muted rounded-lg border border-border overflow-hidden">
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-sm">Interactive map will display here</p>
                  {location.latitude && location.longitude && (
                    <p className="text-xs mt-1">Lat: {location.latitude}, Lng: {location.longitude}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
