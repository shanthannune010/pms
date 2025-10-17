import React from 'react';
import { MapPin, Edit, Trash2, Copy, Eye } from 'lucide-react';
import { Property, getPropertyTypeLabel, getPropertyStatusColor, getCleaningStatusColor } from '@/data/propertyData';
import { Badge } from '@/components/common/Badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
  property: Property;
  viewMode: 'grid' | 'list';
  onView: (property: Property) => void;
  onDuplicate: (property: Property) => void;
  onDelete: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  viewMode,
  onView,
  onDuplicate,
  onDelete,
}) => {
  const channelIcons: Record<string, string> = {
    airbnb: '🏠',
    booking: '🅱️',
    vrbo: '🏡',
  };

  if (viewMode === 'list') {
    return (
      <div className="min-w-[900px] grid grid-cols-12 gap-4 p-4 bg-card hover:bg-accent/50 rounded-lg transition-colors border border-border items-center">
        <div className="col-span-1">
          <img
            src={property.images[0]}
            alt={property.name}
            className="w-16 h-16 object-cover rounded-lg"
          />
        </div>
        <div className="col-span-2">
          <h3 className="font-semibold text-foreground text-sm">{property.name}</h3>
          {property.nickname && <p className="text-xs text-muted-foreground">{property.nickname}</p>}
        </div>
        <div className="col-span-2">
          <span className="text-sm text-foreground">{getPropertyTypeLabel(property.propertyType)}</span>
        </div>
        <div className="col-span-2">
          <span className="text-sm text-foreground">{property.location.city}, {property.location.state}</span>
        </div>
        <div className="col-span-2">
          <Badge className={getPropertyStatusColor(property.status)}>
            {property.status === 'listed' ? 'Listed' : 'Unlisted'}
          </Badge>
        </div>
        <div className="col-span-2">
          <Badge className={getCleaningStatusColor(property.cleaningStatus)}>
            {property.cleaningStatus.replace('_', ' ')}
          </Badge>
        </div>
        <div className="col-span-1 flex flex-wrap gap-1">
          {property.connectedChannels.map(channel => (
            <Badge key={channel} variant="default" className="text-xs">
              {channel === 'airbnb' ? 'A' : channel === 'booking' ? 'B' : 'V'}
            </Badge>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group" onClick={() => onView(property)}>
      <div className="relative overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.name}
          className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="secondary" size="icon" className="bg-background/80 backdrop-blur-sm">
                ⋮
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDuplicate(property); }}>
                <Copy className="w-4 h-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete(property); }} className="text-danger">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2 truncate">{property.name}</h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{property.location.city}, {property.location.state}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="default" className="text-xs">
            {getPropertyTypeLabel(property.propertyType)}
          </Badge>
          <Badge className={`${getPropertyStatusColor(property.status)} text-white text-xs font-medium`}>
            {property.status === 'listed' ? 'Listed' : 'Unlisted'}
          </Badge>
          <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white text-xs`}>
            {property.cleaningStatus.replace('_', ' ')}
          </Badge>
        </div>
        {property.connectedChannels.length > 0 && (
          <div className="flex gap-2 pt-2 border-t border-border">
            {property.connectedChannels.map(channel => (
              <span key={channel} className="text-lg" title={channel}>
                {channelIcons[channel]}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
