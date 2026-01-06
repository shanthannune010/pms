import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Grid3x3, List, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Property, PropertyStatus, CleaningStatus, PropertyType } from '@/data/propertyData';
import { PropertyCard } from './PropertyCard';
import { useNavigate } from 'react-router-dom';
import { workingSupabaseService, WorkingPropertyData } from '@/lib/workingSupabaseService';

export const PropertiesList: React.FC = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [cleaningFilter, setCleaningFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewingProperty, setViewingProperty] = useState<string | null>(null);
  const itemsPerPage = 12;

  // Transform WorkingPropertyData to Property format
  const transformPropertyData = (data: WorkingPropertyData): Property => {
    return {
      id: data.id || '',
      name: data.property_name || '',
      listingType: data.listing_type as 'private_room' | 'entire_home' || 'entire_home',
      propertyType: data.property_type as PropertyType || 'house',
      propertySize: data.property_size || 0,
      propertySizeUnit: data.unit || 'sqft',
      occupancy: data.occupancy || 1,
      location: {
        addressMode: 'full',
        street: data.street || '',
        city: data.city || '',
        state: data.state || '',
        country: data.country || '',
        zipCode: data.zipcode?.toString() || '',
        latitude: data.latitude,
        longitude: data.longitude,
      },
      rooms: data.room_type ? [{
        id: 'room-1',
        type: data.room_type as any,
        name: data.room_name || 'Main Room',
        isShared: data.shared_room || false,
        beds: data.bed_type?.map((bed, index) => ({ id: `bed-${index}`, type: bed as any })) || [],
      }] : [],
      amenities: data.popular_amenities || [],
      pricing: {
        weekdayPrice: data.weekday_price || 0,
        weekendPrice: data.weekend_price || 0,
        cleaningFee: data.cleaning_fee || 0,
        cleaningFeeType: 'per_night',
        extraPersonFee: 0,
        securityDeposit: data.security_deposit || 0,
        weeklyDiscount: 0,
        monthlyDiscount: 0,
        markupMarkdown: 0,
        currency: 'USD',
      },
      availability: {
        minStay: data.min_stay || 1,
        maxStay: data.max_stay || 30,
        bookingCategory: 'instant',
      },
      policies: {
        checkIn: {
          startTime: data.check_in_start || '15:00',
          endTime: data.check_in_end || '22:00',
          autoBlockBefore: data.auto_block_night_before || false,
          doorCode: data.door_code,
          lockCode: data.lock_code,
        },
        checkOut: {
          time: data.check_out || '11:00',
          autoBlockAfter: data.auto_block_night_after || false,
        },
        arrival: {
          entryMethod: data.early_method || 'Door code',
          backupEntryMethod: data.backup_entry_method,
          additionalInstructions: data.additional_instructions,
          luggageStorage: data.luggage_storage,
          checkoutInstructions: data.check_out_instructions,
        },
        houseRules: {
          suitableForChildren: data.suitable_for_children || false,
          suitableForInfants: data.suitable_for_infants || false,
          allowPets: data.allow_pets || false,
          allowSmoking: data.allow_smoking || false,
          allowParties: data.allow_parties || false,
          quietTime: data.quiet_place || false,
          minGuestAge: data.guests_minimum_age || 18,
          additionalRules: data.additional_house_rules,
        },
        cancellation: {
          type: data.policy_type as any || 'flexible',
          fee: data.cancellation_fee as any || 'first_night',
          applyToManual: data.manual_reservations || false,
        },
      },
      images: data.images ? data.images.split(',') : (data.image ? [data.image] : []),
      imageDescriptions: data.image_descriptions ? data.image_descriptions.split(',') : [],
      imageCategories: data.image_categories ? data.image_categories.split(',') : [],
      coverImage: data.cover_image,
      status: data.active_status ? 'listed' : 'unlisted',
      cleaningStatus: 'clean', // Default value since it's not in WorkingPropertyData
      connectedChannels: [], // Default empty array
      nickname: data.nickname,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
      score: 0, // Default value
      homeowner: {
        firstName: data.homeowner_first_name,
        lastName: data.homeowner_last_name,
        email: data.homeowner_email,
        phone: data.homeowner_phone,
        notes: data.homeowner_notes,
      },
      legalEntity: data.legal_entity,
      rentalAgreement: data.rental_agreement,
      registrationNumber: data.registration_number,
      registrationIssueDate: data.registration_issue_date,
      registrationJurisdiction: data.registration_jurisdiction,
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
    };
  };

  // Fetch properties from Supabase
  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      setError(null);
      
      try {
        console.log('PropertiesList: Starting to fetch properties...');
        const result = await workingSupabaseService.getProperties();
        
        console.log('PropertiesList: Service result:', result);
        
        if (result.success && result.properties) {
          console.log('PropertiesList: Raw properties from Supabase:', result.properties);
          const transformedProperties = result.properties.map(transformPropertyData);
          console.log('PropertiesList: Transformed properties:', transformedProperties);
          setProperties(transformedProperties);
        } else {
          console.error('PropertiesList: Failed to fetch properties:', result.error);
          setError(result.error || 'Failed to fetch properties');
        }
      } catch (err) {
        console.error('PropertiesList: Unexpected error:', err);
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const filteredProperties = useMemo(() => {
    console.log('PropertiesList: Filtering properties...');
    console.log('PropertiesList: Total properties:', properties.length);
    console.log('PropertiesList: Search query:', searchQuery);
    console.log('PropertiesList: Status filter:', statusFilter);
    console.log('PropertiesList: Cleaning filter:', cleaningFilter);
    
    const filtered = properties.filter(property => {
      console.log('PropertiesList: Checking property:', property.name);
      console.log('PropertiesList: Property status:', property.status);
      console.log('PropertiesList: Property cleaning status:', property.cleaningStatus);
      
      const matchesSearch = property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.state.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || property.status === statusFilter;
      const matchesCleaning = cleaningFilter === 'all' || property.cleaningStatus === cleaningFilter;
      
      // Debug: Log the actual values being compared
      console.log('PropertiesList: Comparing status - filter:', statusFilter, 'property:', property.status, 'match:', matchesStatus);
      console.log('PropertiesList: Comparing cleaning - filter:', cleaningFilter, 'property:', property.cleaningStatus, 'match:', matchesCleaning);
      
      console.log('PropertiesList: Matches search:', matchesSearch);
      console.log('PropertiesList: Matches status:', matchesStatus);
      console.log('PropertiesList: Matches cleaning:', matchesCleaning);
      
      const result = matchesSearch && matchesStatus && matchesCleaning;
      console.log('PropertiesList: Property passes filter:', result);
      
      return result;
    });
    
    console.log('PropertiesList: Filtered properties count:', filtered.length);
    return filtered;
  }, [properties, searchQuery, statusFilter, cleaningFilter]);

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleView = async (property: Property) => {
    try {
      console.log('PropertiesList: Fetching property details for:', property.id);
      setViewingProperty(property.id);
      
      const result = await workingSupabaseService.getPropertyById(property.id);
      
      if (result.success && result.property) {
        console.log('PropertiesList: Property details fetched successfully:', result.property);
        // Transform the data to Property format
        const transformedProperty = transformPropertyData(result.property);
        console.log('PropertiesList: Transformed property details:', transformedProperty);
        
        // Navigate to the property details page
        navigate(`/properties/${property.id}`);
      } else {
        console.error('PropertiesList: Failed to fetch property details:', result.error);
        // Still navigate even if fetch fails, in case the details page can handle it
        navigate(`/properties/${property.id}`);
      }
    } catch (err) {
      console.error('PropertiesList: Error fetching property details:', err);
      // Still navigate even if fetch fails
      navigate(`/properties/${property.id}`);
    } finally {
      setViewingProperty(null);
    }
  };

  const handleEdit = (property: Property) => {
    navigate(`/properties/${property.id}/edit`);
  };

  const handleDuplicate = (property: Property) => {
    console.log('Duplicate property:', property.id);
  };

  const handleDelete = (property: Property) => {
    console.log('Delete property:', property.id);
  };

  return (
    <div className="space-y-6">
      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All (Status)</SelectItem>
              <SelectItem value="listed">Listed</SelectItem>
              <SelectItem value="unlisted">Unlisted</SelectItem>
            </SelectContent>
          </Select>
          <Select value={cleaningFilter} onValueChange={setCleaningFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Cleaning" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All (Cleaning)</SelectItem>
              <SelectItem value="clean">Clean</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="dirty">Dirty</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('grid')}
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
          <Button onClick={() => navigate('/properties/new')} className="gap-2 whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Add New Property
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading properties...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-12">
          <p className="text-red-500">Error: {error}</p>
        </div>
      )}

      {/* Results count */}
      {!loading && !error && (
        <p className="text-sm text-muted-foreground">
          Showing {paginatedProperties.length} of {filteredProperties.length} properties
        </p>
      )}

      {/* Properties Grid/List */}
      {!loading && !error && (
        <>
          {paginatedProperties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No properties found</p>
            </div>
          ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {paginatedProperties.map(property => (
            <PropertyCard
              key={property.id}
              property={property}
              viewMode={viewMode}
              onView={handleView}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
              isLoading={viewingProperty === property.id}
            />
          ))}
        </div>
      ) : (
        <div className="w-full">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <div className="min-w-[900px]">
              {/* Table Header */}
              <div className="flex items-center gap-4 p-4 pr-16 bg-muted/50 rounded-t-lg font-semibold text-sm text-foreground border-b border-border">
                <div className="w-20">Image</div>
                <div className="flex-[3]">Property Name</div>
                <div className="w-24">Type</div>
                <div className="flex-[2]">Location</div>
                <div className="flex-[2]">Listing Status</div>
                <div className="w-32">Cleaning</div>
                <div className="w-24">Channels</div>
              </div>
              {/* Table Rows */}
              <div className="bg-card rounded-b-lg border border-t-0 border-border">
                {paginatedProperties.map(property => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    viewMode={viewMode}
                    onView={handleView}
                    onDuplicate={handleDuplicate}
                    onDelete={handleDelete}
                    isLoading={viewingProperty === property.id}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Card View */}
          <div className="md:hidden space-y-3">
            {paginatedProperties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
                viewMode="list-mobile"
                onView={handleView}
                onDuplicate={handleDuplicate}
                onDelete={handleDelete}
                isLoading={viewingProperty === property.id}
              />
            ))}
          </div>
        </div>
      )}
        </>
      )}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <div className="flex justify-center gap-2 pb-4">
          <Button
            variant="outline"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <Button
              key={page}
              variant={currentPage === page ? 'default' : 'outline'}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}
          <Button
            variant="outline"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};
