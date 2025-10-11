import React, { useState } from 'react';
import { Property, amenitiesData } from '@/data/propertyData';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AmenitiesStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const AmenitiesStep: React.FC<AmenitiesStepProps> = ({ data, onChange }) => {
  const selectedAmenities = data.amenities || [];
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['Popular Amenities']);

  const toggleAmenity = (amenity: string) => {
    const updated = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter(a => a !== amenity)
      : [...selectedAmenities, amenity];
    onChange({ ...data, amenities: updated });
  };

  const selectAll = (category: string) => {
    const categoryItems = amenitiesData.find(c => c.category === category)?.items || [];
    const allSelected = categoryItems.every(item => selectedAmenities.includes(item));
    
    if (allSelected) {
      onChange({
        ...data,
        amenities: selectedAmenities.filter(a => !categoryItems.includes(a)),
      });
    } else {
      onChange({
        ...data,
        amenities: [...new Set([...selectedAmenities, ...categoryItems])],
      });
    }
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const filteredAmenities = amenitiesData.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.items.length > 0);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Amenities</h2>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search amenities..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <p className="text-sm text-muted-foreground">
        Selected: {selectedAmenities.length} amenities
      </p>

      <div className="space-y-4">
        {filteredAmenities.map((category) => {
          const isExpanded = expandedCategories.includes(category.category);
          const selectedCount = category.items.filter(item =>
            selectedAmenities.includes(item)
          ).length;

          return (
            <div key={category.category} className="border border-border rounded-lg">
              <div
                className="p-4 flex justify-between items-center cursor-pointer hover:bg-muted/50"
                onClick={() => toggleCategory(category.category)}
              >
                <div className="flex items-center gap-2 flex-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-0 h-auto hover:bg-transparent"
                  >
                    <svg
                      className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Button>
                  <div>
                    <h3 className="font-semibold text-foreground">{category.category}</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedCount} of {category.items.length} selected
                    </p>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="p-4 pt-0 space-y-3">
                  <div className="flex items-center space-x-2 pb-2 border-b border-border">
                    <Checkbox
                      id={`select-all-${category.category}`}
                      checked={selectedCount === category.items.length}
                      onCheckedChange={() => selectAll(category.category)}
                    />
                    <Label htmlFor={`select-all-${category.category}`} className="text-sm font-medium cursor-pointer">
                      Select All
                    </Label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {category.items.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox
                          id={amenity}
                          checked={selectedAmenities.includes(amenity)}
                          onCheckedChange={() => toggleAmenity(amenity)}
                        />
                        <Label htmlFor={amenity} className="text-sm cursor-pointer">
                          {amenity}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
