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
  viewMode: 'grid' | 'list' | 'mobile-list';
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

  // Mobile/Tablet List View (Card format)
  if (viewMode === 'mobile-list') {
    return (
      <div className="bg-card border border-border rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer" onClick={() => onView(property)}>
        <div className="flex gap-3">
          {/* Thumbnail */}
          <img
            src={property.images[0]}
            alt={property.name}
            className="w-20 h-20 object-cover rounded-md flex-shrink-0"
          />
          
          {/* Content */}
          <div className="flex-1 min-w-0 space-y-2">
            <h3 className="font-semibold text-foreground text-sm truncate">{property.name}</h3>
            
            <div className="flex flex-wrap gap-1.5">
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
            
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{property.location.city}, {property.location.state}</span>
            </div>
            
            {property.connectedChannels.length > 0 && (
              <div className="flex gap-1.5">
                {property.connectedChannels.map(channel => (
                  <span key={channel} className="text-base" title={channel}>
                    {channelIcons[channel]}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Desktop List View (Table format)
  if (viewMode === 'list') {
    return (
      <div className="grid grid-cols-12 gap-4 p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer" onClick={() => onView(property)}>
        {/* Image */}
        <div className="col-span-1">
          <img
            src={property.images[0]}
            alt={property.name}
            className="w-16 h-16 object-cover rounded-md"
          />
        </div>
        
        {/* Property Name */}
        <div className="col-span-2 flex items-center">
          <p className="font-semibold text-foreground truncate">{property.name}</p>
        </div>
        
        {/* Type */}
        <div className="col-span-1 flex items-center">
          <Badge variant="default" className="text-xs">
            {getPropertyTypeLabel(property.propertyType)}
          </Badge>
        </div>
        
        {/* Location */}
        <div className="col-span-2 flex items-center">
          <div className="flex items-center gap-1 text-muted-foreground text-sm min-w-0">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{property.location.city}, {property.location.state}</span>
          </div>
        </div>
        
        {/* Listing Status */}
        <div className="col-span-2 flex items-center">
          <Badge className={`${getPropertyStatusColor(property.status)} text-white text-xs font-medium`}>
            {property.status === 'listed' ? 'Listed' : 'Unlisted'}
          </Badge>
        </div>
        
        {/* Cleaning Status */}
        <div className="col-span-2 flex items-center">
          <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white text-xs`}>
            {property.cleaningStatus.replace('_', ' ')}
          </Badge>
        </div>
        
        {/* Channels */}
        <div className="col-span-1 flex items-center">
          {property.connectedChannels.length > 0 ? (
            <div className="flex gap-1">
              {property.connectedChannels.map(channel => (
                <span key={channel} className="text-base" title={channel}>
                  {channelIcons[channel]}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-xs text-muted-foreground">-</span>
          )}
        </div>
        
        {/* Actions */}
        <div className="col-span-1 flex items-center justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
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
