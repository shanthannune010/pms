import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useToastContext } from '@/contexts/ToastContext';
import { propertyTypes, bedTypes, roomTypes, amenitiesData, BedType, RoomType } from '@/data/propertyData';
import { Plus, Minus, ChevronDown, Trash2, GripVertical } from 'lucide-react';
import { Badge } from '@/components/common/Badge';

interface EditPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: string;
  data: any;
  onSave: (data: any) => void;
  loading?: boolean;
}

export const EditPropertyModal: React.FC<EditPropertyModalProps> = ({
  isOpen,
  onClose,
  section,
  data,
  onSave,
  loading = false,
}) => {
  const { showToast } = useToastContext();
  const [formData, setFormData] = useState(data);

  // Update formData when data changes
  React.useEffect(() => {
    if (data) {
      setFormData(data);
    }
  }, [data]);

  const handleSave = () => {
    onSave(formData);
    showToast('success', `${section} updated successfully`);
    onClose();
  };

  // Don't render if no data
  if (!formData) {
    return null;
  }

  const renderFields = () => {
    switch (section) {
      case 'Property Information':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Property Name <span className="text-danger">*</span></Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="listingType">Listing Type</Label>
              <Select value={formData.listingType} onValueChange={(value) => setFormData({ ...formData, listingType: value })}>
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
              <Label htmlFor="propertyType">Property Type</Label>
              <Select value={formData.propertyType} onValueChange={(value) => setFormData({ ...formData, propertyType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {propertyTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="propertySize">Property Size</Label>
                <Input
                  id="propertySize"
                  type="number"
                  value={formData.propertySize || ''}
                  onChange={(e) => setFormData({ ...formData, propertySize: Number(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="propertySizeUnit">Unit</Label>
                <Select value={formData.propertySizeUnit || 'sqft'} onValueChange={(value) => setFormData({ ...formData, propertySizeUnit: value })}>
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
              <Label htmlFor="occupancy">Occupancy</Label>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setFormData({ ...formData, occupancy: Math.max(1, (formData.occupancy || 1) - 1) })}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <Input
                  id="occupancy"
                  type="number"
                  className="text-center"
                  value={formData.occupancy || 1}
                  onChange={(e) => setFormData({ ...formData, occupancy: Number(e.target.value) })}
                  min={1}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setFormData({ ...formData, occupancy: (formData.occupancy || 1) + 1 })}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="checkInTime">Check-In Time</Label>
                <Input
                  id="checkInTime"
                  type="time"
                  value={formData.policies?.checkIn?.startTime || '15:00'}
                  onChange={(e) => setFormData({
                    ...formData,
                    policies: {
                      ...formData.policies,
                      checkIn: { ...formData.policies?.checkIn, startTime: e.target.value }
                    }
                  })}
                />
              </div>
              <div>
                <Label htmlFor="checkOutTime">Check-Out Time</Label>
                <Input
                  id="checkOutTime"
                  type="time"
                  value={formData.policies?.checkOut?.time || '11:00'}
                  onChange={(e) => setFormData({
                    ...formData,
                    policies: {
                      ...formData.policies,
                      checkOut: { ...formData.policies?.checkOut, time: e.target.value }
                    }
                  })}
                />
              </div>
            </div>
          </div>
        );
      
      case 'Location':
        return (
          <div className="space-y-4">
            <div>
              <Label>Address Input Type</Label>
              <RadioGroup
                value={formData.location?.addressMode || 'full'}
                onValueChange={(value) => setFormData({
                  ...formData,
                  location: { ...formData.location, addressMode: value }
                })}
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

            {formData.location?.addressMode === 'full' ? (
              <>
                <div>
                  <Label htmlFor="street">Street & Number</Label>
                  <Input
                    id="street"
                    value={formData.location?.street || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      location: { ...formData.location, street: e.target.value }
                    })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.location?.city || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        location: { ...formData.location, city: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={formData.location?.state || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        location: { ...formData.location, state: e.target.value }
                      })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={formData.location?.country || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        location: { ...formData.location, country: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">Zip Code</Label>
                    <Input
                      id="zipCode"
                      value={formData.location?.zipCode || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        location: { ...formData.location, zipCode: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="latitude">Latitude</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="0.0001"
                    value={formData.location?.latitude || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      location: { ...formData.location, latitude: Number(e.target.value) }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="longitude">Longitude</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="0.0001"
                    value={formData.location?.longitude || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      location: { ...formData.location, longitude: Number(e.target.value) }
                    })}
                  />
                </div>
              </div>
            )}

            <Collapsible>
              <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium">
                <ChevronDown className="w-4 h-4" />
                Additional Location Details
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4 space-y-4">
                <div>
                  <Label htmlFor="neighborhood">Neighborhood</Label>
                  <Input
                    id="neighborhood"
                    value={formData.location?.neighborhood || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      location: { ...formData.location, neighborhood: e.target.value }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="buildingName">Building Name</Label>
                  <Input
                    id="buildingName"
                    value={formData.location?.buildingName || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      location: { ...formData.location, buildingName: e.target.value }
                    })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="unit">Apartment/Unit</Label>
                    <Input
                      id="unit"
                      value={formData.location?.unit || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        location: { ...formData.location, unit: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="floor">Floor</Label>
                    <Input
                      id="floor"
                      value={formData.location?.floor || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        location: { ...formData.location, floor: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        );

      case 'Rooms & Beds':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Rooms</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const newRoom = {
                    id: `room-${Date.now()}`,
                    type: 'bedroom' as RoomType,
                    name: '',
                    isShared: false,
                    beds: []
                  };
                  setFormData({
                    ...formData,
                    rooms: [...(formData.rooms || []), newRoom]
                  });
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Room
              </Button>
            </div>

            {formData.rooms?.map((room: any, index: number) => (
              <div key={room.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Room {index + 1}</h4>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const newRooms = formData.rooms.filter((_: any, i: number) => i !== index);
                      setFormData({ ...formData, rooms: newRooms });
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-danger" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Room Type</Label>
                    <Select
                      value={room.type}
                      onValueChange={(value) => {
                        const newRooms = [...formData.rooms];
                        newRooms[index] = { ...room, type: value };
                        setFormData({ ...formData, rooms: newRooms });
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {roomTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Room Name (Optional)</Label>
                    <Input
                      value={room.name}
                      onChange={(e) => {
                        const newRooms = [...formData.rooms];
                        newRooms[index] = { ...room, name: e.target.value };
                        setFormData({ ...formData, rooms: newRooms });
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={room.isShared}
                    onCheckedChange={(checked) => {
                      const newRooms = [...formData.rooms];
                      newRooms[index] = { ...room, isShared: checked };
                      setFormData({ ...formData, rooms: newRooms });
                    }}
                  />
                  <Label>Shared Room</Label>
                </div>

                {room.type === 'bathroom' && (
                  <div>
                    <Label>Bathroom Type</Label>
                    <Select
                      value={room.bathroomType || 'full'}
                      onValueChange={(value) => {
                        const newRooms = [...formData.rooms];
                        newRooms[index] = { ...room, bathroomType: value };
                        setFormData({ ...formData, rooms: newRooms });
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full">Full Bathroom</SelectItem>
                        <SelectItem value="half">Half Bathroom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {room.type === 'bedroom' && (
                  <div className="space-y-2">
                    <Label>Beds</Label>
                    {room.beds?.map((bed: any, bedIndex: number) => (
                      <div key={bed.id} className="flex items-center gap-2">
                        <Badge variant="default">
                          {bedTypes.find(t => t.value === bed.type)?.label}
                        </Badge>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            const newRooms = [...formData.rooms];
                            newRooms[index].beds = room.beds.filter((_: any, i: number) => i !== bedIndex);
                            setFormData({ ...formData, rooms: newRooms });
                          }}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newRooms = [...formData.rooms];
                        const newBed = { id: `bed-${Date.now()}`, type: 'queen' as BedType };
                        newRooms[index].beds = [...(room.beds || []), newBed];
                        setFormData({ ...formData, rooms: newRooms });
                      }}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Bed
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        );

      case 'Amenities':
        return (
          <div className="space-y-6">
            {amenitiesData.map((category) => (
              <div key={category.category}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{category.category}</h4>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const allSelected = category.items.every(item => formData.amenities?.includes(item));
                      const newAmenities = allSelected
                        ? formData.amenities?.filter((a: string) => !category.items.includes(a))
                        : [...new Set([...(formData.amenities || []), ...category.items])];
                      setFormData({ ...formData, amenities: newAmenities });
                    }}
                  >
                    Select All
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {category.items.map((item) => (
                    <div key={item} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.amenities?.includes(item)}
                        onCheckedChange={(checked) => {
                          const newAmenities = checked
                            ? [...(formData.amenities || []), item]
                            : formData.amenities?.filter((a: string) => a !== item);
                          setFormData({ ...formData, amenities: newAmenities });
                        }}
                      />
                      <Label className="text-sm font-normal">{item}</Label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'Pricing & Availability':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3">Availability Settings</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="minStay">Minimum Stay (nights)</Label>
                  <Input
                    id="minStay"
                    type="number"
                    value={formData.availability?.minStay || 1}
                    onChange={(e) => setFormData({
                      ...formData,
                      availability: { ...formData.availability, minStay: Number(e.target.value) }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="maxStay">Maximum Stay (nights)</Label>
                  <Input
                    id="maxStay"
                    type="number"
                    value={formData.availability?.maxStay || 30}
                    onChange={(e) => setFormData({
                      ...formData,
                      availability: { ...formData.availability, maxStay: Number(e.target.value) }
                    })}
                  />
                </div>
              </div>
              <div className="mt-4">
                <Label>Booking Category</Label>
                <RadioGroup
                  value={formData.availability?.bookingCategory || 'instant'}
                  onValueChange={(value) => setFormData({
                    ...formData,
                    availability: { ...formData.availability, bookingCategory: value }
                  })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="instant" id="instant" />
                    <Label htmlFor="instant">Instant Booking</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="request" id="request" />
                    <Label htmlFor="request">Request to Book</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Pricing</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="weekdayPrice">Weekday Price (per night)</Label>
                  <Input
                    id="weekdayPrice"
                    type="number"
                    value={formData.pricing?.weekdayPrice || 0}
                    onChange={(e) => setFormData({
                      ...formData,
                      pricing: { ...formData.pricing, weekdayPrice: Number(e.target.value) }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="weekendPrice">Weekend Price (per night)</Label>
                  <Input
                    id="weekendPrice"
                    type="number"
                    value={formData.pricing?.weekendPrice || 0}
                    onChange={(e) => setFormData({
                      ...formData,
                      pricing: { ...formData.pricing, weekendPrice: Number(e.target.value) }
                    })}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Fees</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cleaningFee">Cleaning Fee</Label>
                    <Input
                      id="cleaningFee"
                      type="number"
                      value={formData.pricing?.cleaningFee || 0}
                      onChange={(e) => setFormData({
                        ...formData,
                        pricing: { ...formData.pricing, cleaningFee: Number(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cleaningFeeType">Type</Label>
                    <Select
                      value={formData.pricing?.cleaningFeeType || 'per_night'}
                      onValueChange={(value) => setFormData({
                        ...formData,
                        pricing: { ...formData.pricing, cleaningFeeType: value }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="per_night">Per Night</SelectItem>
                        <SelectItem value="per_day">Per Day</SelectItem>
                        <SelectItem value="per_guest">Per Guest</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="extraPersonFee">Extra Person Fee</Label>
                  <Input
                    id="extraPersonFee"
                    type="number"
                    value={formData.pricing?.extraPersonFee || 0}
                    onChange={(e) => setFormData({
                      ...formData,
                      pricing: { ...formData.pricing, extraPersonFee: Number(e.target.value) }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="securityDeposit">Security Deposit</Label>
                  <Input
                    id="securityDeposit"
                    type="number"
                    value={formData.pricing?.securityDeposit || 0}
                    onChange={(e) => setFormData({
                      ...formData,
                      pricing: { ...formData.pricing, securityDeposit: Number(e.target.value) }
                    })}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Discounts</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="weeklyDiscount">Weekly Discount (%)</Label>
                  <Input
                    id="weeklyDiscount"
                    type="number"
                    value={formData.pricing?.weeklyDiscount || 0}
                    onChange={(e) => setFormData({
                      ...formData,
                      pricing: { ...formData.pricing, weeklyDiscount: Number(e.target.value) }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="monthlyDiscount">Monthly Discount (%)</Label>
                  <Input
                    id="monthlyDiscount"
                    type="number"
                    value={formData.pricing?.monthlyDiscount || 0}
                    onChange={(e) => setFormData({
                      ...formData,
                      pricing: { ...formData.pricing, monthlyDiscount: Number(e.target.value) }
                    })}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'Description':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.description?.title || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  description: { ...formData.description, title: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="summary">Summary</Label>
              <Textarea
                id="summary"
                value={formData.description?.summary || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  description: { ...formData.description, summary: e.target.value }
                })}
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="space">The Space</Label>
              <Textarea
                id="space"
                value={formData.description?.space || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  description: { ...formData.description, space: e.target.value }
                })}
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="neighborhood">The Neighborhood</Label>
              <Textarea
                id="neighborhood"
                value={formData.description?.neighborhood || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  description: { ...formData.description, neighborhood: e.target.value }
                })}
                rows={3}
              />
            </div>
          </div>
        );

      case 'Policies':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3">Check-in Policies</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="checkInStart">Check-in Start</Label>
                    <Input
                      id="checkInStart"
                      type="time"
                      value={formData.policies?.checkIn?.startTime || '15:00'}
                      onChange={(e) => setFormData({
                        ...formData,
                        policies: {
                          ...formData.policies,
                          checkIn: { ...formData.policies?.checkIn, startTime: e.target.value }
                        }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="checkInEnd">Check-in End</Label>
                    <Input
                      id="checkInEnd"
                      type="time"
                      value={formData.policies?.checkIn?.endTime || '22:00'}
                      onChange={(e) => setFormData({
                        ...formData,
                        policies: {
                          ...formData.policies,
                          checkIn: { ...formData.policies?.checkIn, endTime: e.target.value }
                        }
                      })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="doorCode">Door Code</Label>
                  <Input
                    id="doorCode"
                    value={formData.policies?.checkIn?.doorCode || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        checkIn: { ...formData.policies?.checkIn, doorCode: e.target.value }
                      }
                    })}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Check-out Policies</h4>
              <div>
                <Label htmlFor="checkOutTime">Check-out Time</Label>
                <Input
                  id="checkOutTime"
                  type="time"
                  value={formData.policies?.checkOut?.time || '11:00'}
                  onChange={(e) => setFormData({
                    ...formData,
                    policies: {
                      ...formData.policies,
                      checkOut: { ...formData.policies?.checkOut, time: e.target.value }
                    }
                  })}
                />
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">House Rules</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Suitable for children 2-12</Label>
                  <Switch
                    checked={formData.policies?.houseRules?.suitableForChildren || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        houseRules: { ...formData.policies?.houseRules, suitableForChildren: checked }
                      }
                    })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Suitable for infants under 2</Label>
                  <Switch
                    checked={formData.policies?.houseRules?.suitableForInfants || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        houseRules: { ...formData.policies?.houseRules, suitableForInfants: checked }
                      }
                    })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Allow pets</Label>
                  <Switch
                    checked={formData.policies?.houseRules?.allowPets || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        houseRules: { ...formData.policies?.houseRules, allowPets: checked }
                      }
                    })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Allow smoking</Label>
                  <Switch
                    checked={formData.policies?.houseRules?.allowSmoking || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        houseRules: { ...formData.policies?.houseRules, allowSmoking: checked }
                      }
                    })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Allow parties/events</Label>
                  <Switch
                    checked={formData.policies?.houseRules?.allowParties || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        houseRules: { ...formData.policies?.houseRules, allowParties: checked }
                      }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="minGuestAge">Primary Guest Minimum Age</Label>
                  <Input
                    id="minGuestAge"
                    type="number"
                    value={formData.policies?.houseRules?.minGuestAge || 18}
                    onChange={(e) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        houseRules: { ...formData.policies?.houseRules, minGuestAge: Number(e.target.value) }
                      }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="additionalRules">Additional House Rules</Label>
                  <Textarea
                    id="additionalRules"
                    value={formData.policies?.houseRules?.additionalRules || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        houseRules: { ...formData.policies?.houseRules, additionalRules: e.target.value }
                      }
                    })}
                    rows={3}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Cancellation Policy</h4>
              <div className="space-y-4">
                <div>
                  <Label>Policy Type</Label>
                  <Select
                    value={formData.policies?.cancellation?.type || 'flexible'}
                    onValueChange={(value) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        cancellation: { ...formData.policies?.cancellation, type: value }
                      }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="free">Free</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                      <SelectItem value="semi_flexible">Semi-Flexible</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="firm">Firm</SelectItem>
                      <SelectItem value="semi_strict">Semi-Strict</SelectItem>
                      <SelectItem value="strict">Strict</SelectItem>
                      <SelectItem value="super_strict">Super Strict</SelectItem>
                      <SelectItem value="non_refundable">Non-Refundable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Cancellation Fee</Label>
                  <Select
                    value={formData.policies?.cancellation?.fee || 'first_night'}
                    onValueChange={(value) => setFormData({
                      ...formData,
                      policies: {
                        ...formData.policies,
                        cancellation: { ...formData.policies?.cancellation, fee: value }
                      }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="total">Total Price</SelectItem>
                      <SelectItem value="50_percent">50%</SelectItem>
                      <SelectItem value="first_night">First Night</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'Status':
        return (
          <div className="space-y-4">
            <div>
              <Label>Property Status</Label>
              <RadioGroup
                value={formData.status || 'listed'}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="listed" id="listed" />
                  <Label htmlFor="listed">Listed</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="unlisted" id="unlisted" />
                  <Label htmlFor="unlisted">Unlisted</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="p-3 bg-muted rounded-md">
              <p className="text-sm text-muted-foreground">
                {formData.status === 'listed'
                  ? 'Your property will be visible to guests and available for bookings.'
                  : 'Your property will be hidden from guests and unavailable for bookings.'}
              </p>
            </div>
          </div>
        );

      case 'Homeowner':
        return (
          <div className="space-y-4">
            <div>
              <Label>Search Existing Account</Label>
              <Input
                placeholder="Search by name or email..."
                className="mb-2"
              />
              <Button type="button" variant="outline" className="w-full">
                Search Account
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or Add New</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.homeowner?.firstName || ''}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      homeowner: { ...formData.homeowner, firstName: e.target.value }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.homeowner?.lastName || ''}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      homeowner: { ...formData.homeowner, lastName: e.target.value }
                    })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.homeowner?.email || ''}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    homeowner: { ...formData.homeowner, email: e.target.value }
                  })}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.homeowner?.phone || ''}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    homeowner: { ...formData.homeowner, phone: e.target.value }
                  })}
                />
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.homeowner?.notes || ''}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    homeowner: { ...formData.homeowner, notes: e.target.value }
                  })}
                  rows={3}
                />
              </div>
            </div>
          </div>
        );

      case 'Legal Information':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="legalEntity">Legal Entity</Label>
              <Input
                id="legalEntity"
                value={formData.legalEntity || ''}
                onChange={(e) => setFormData({ ...formData, legalEntity: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="rentalAgreement">Rental Agreement</Label>
              <Select
                value={formData.rentalAgreement || ''}
                onValueChange={(value) => setFormData({ ...formData, rentalAgreement: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agreement" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Agreement</SelectItem>
                  <SelectItem value="custom">Custom Agreement</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="registrationNumber">Registration Number</Label>
              <Input
                id="registrationNumber"
                value={formData.registrationNumber || ''}
                onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="registrationIssueDate">Registration Issue Date</Label>
              <Input
                id="registrationIssueDate"
                type="date"
                value={formData.registrationIssueDate || ''}
                onChange={(e) => setFormData({ ...formData, registrationIssueDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="jurisdiction">Jurisdiction</Label>
              <Input
                id="jurisdiction"
                value={formData.registrationJurisdiction || ''}
                onChange={(e) => setFormData({ ...formData, registrationJurisdiction: e.target.value })}
              />
            </div>
          </div>
        );
      
      default:
        return <p className="text-muted-foreground">Edit form for {section}</p>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit {section}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {renderFields()}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
