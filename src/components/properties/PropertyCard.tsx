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
  viewMode: 'grid' | 'list' | 'list-mobile';
  onView: (property: Property) => void;
  onDuplicate: (property: Property) => void;
  onDelete: (property: Property) => void;
  isLoading?: boolean; // Loading state for individual property clicks
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  viewMode,
  onView,
  onDuplicate,
  onDelete,
  isLoading = false,
}) => {
  const channelIcons: Record<string, string> = {
    airbnb: '🏠',
    booking: '🅱️',
    vrbo: '🏡',
  };

  // Mobile/Tablet Card View
  if (viewMode === 'list-mobile') {
    return (
      <div className={`bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow ${
        isLoading ? 'opacity-75' : ''
      }`}>
        <div className="flex gap-3 p-4">
          <img
            src={property.coverImage || property.images[0]}
            alt={property.name}
            className={`w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-md flex-shrink-0 ${
              isLoading ? 'cursor-wait' : 'cursor-pointer'
            }`}
            onClick={isLoading ? undefined : () => onView(property)}
          />
          <div className="flex-1 min-w-0">
            <h3 
              className={`font-semibold text-foreground text-sm sm:text-base mb-1 ${
                isLoading ? 'cursor-wait' : 'cursor-pointer hover:text-primary'
              }`}
              onClick={isLoading ? undefined : () => onView(property)}
            >
              {property.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-2">
              {getPropertyTypeLabel(property.propertyType)}
            </p>
            <div className="flex items-center gap-1 text-muted-foreground text-xs mb-2">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{property.location.city}, {property.location.state}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              <Badge className={`${getPropertyStatusColor(property.status)} text-white text-xs`}>
                {property.status === 'listed' ? 'Listed' : 'Unlisted'}
              </Badge>
              <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white text-xs`}>
                {property.cleaningStatus.replace('_', ' ')}
              </Badge>
            </div>
            {property.connectedChannels.length > 0 && (
              <div className="flex gap-1.5 items-center">
                <span className="text-xs text-muted-foreground">Channels:</span>
                {property.connectedChannels.map(channel => (
                  <span key={channel} className="text-base" title={channel}>
                    {channelIcons[channel]}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onView(property)}
              className="h-8 w-8"
            >
              <Eye className="w-4 h-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  ⋮
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onDuplicate(property)}>
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDelete(property)} className="text-danger">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    );
  }

  // Desktop List View (Table Row)
  if (viewMode === 'list') {
    return (
      <div className={`relative flex items-center gap-4 p-4 pr-16 border-b border-border transition-colors ${
        isLoading ? 'opacity-75 bg-muted/20' : 'hover:bg-muted/30'
      }`}>
        {/* Image */}
        <div className="w-20 flex-shrink-0">
          <img
            src={property.coverImage || property.images[0]}
            alt={property.name}
            className={`w-16 h-12 object-cover rounded ${
              isLoading ? 'cursor-wait' : 'cursor-pointer'
            }`}
            onClick={isLoading ? undefined : () => onView(property)}
          />
        </div>
        
        {/* Property Name */}
        <div className="flex-[3] min-w-0">
          <h3 
            className={`font-medium text-foreground truncate ${
              isLoading ? 'cursor-wait' : 'cursor-pointer hover:text-primary'
            }`}
            onClick={isLoading ? undefined : () => onView(property)}
          >
            {property.name}
          </h3>
        </div>
        
        {/* Type */}
        <div className="w-24 flex-shrink-0">
          <span className="text-sm text-foreground">
            {getPropertyTypeLabel(property.propertyType)}
          </span>
        </div>
        
        {/* Location */}
        <div className="flex-[2] min-w-0">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{property.location.city}, {property.location.state}</span>
          </div>
        </div>
        
        {/* Listing Status */}
        <div className="flex-[2] flex-shrink-0">
          <Badge className={`${getPropertyStatusColor(property.status)} text-white text-xs`}>
            {property.status === 'listed' ? 'Listed' : 'Unlisted'}
          </Badge>
        </div>
        
        {/* Cleaning Status */}
        <div className="w-32 flex-shrink-0">
          <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white text-xs whitespace-nowrap`}>
            {property.cleaningStatus.replace('_', ' ')}
          </Badge>
        </div>
        
        {/* Channels */}
        <div className="w-24 flex-shrink-0">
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
        
        {/* Actions - Positioned at the end */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                ⋮
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onView(property)}>
                <Eye className="w-4 h-4 mr-2" />
                View
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDuplicate(property)}>
                <Copy className="w-4 h-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(property)} className="text-danger">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div 
      className={`bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 group ${
        isLoading ? 'cursor-wait opacity-75' : 'cursor-pointer'
      }`} 
      onClick={isLoading ? undefined : () => onView(property)}
    >
      <div className="relative overflow-hidden">
        <img
          src={property.coverImage || property.images[0]}
          alt={property.name}
          className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {isLoading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-white text-sm">Loading...</div>
          </div>
        )}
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
