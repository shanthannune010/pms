import React, { useState, useMemo } from 'react';
import { Plus, Grid3x3, List, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { properties, Property, PropertyStatus, CleaningStatus, PropertyType } from '@/data/propertyData';
import { PropertyCard } from './PropertyCard';
import { useNavigate } from 'react-router-dom';

export const PropertiesList: React.FC = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [cleaningFilter, setCleaningFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      const matchesSearch = property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.state.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || property.status === statusFilter;
      const matchesCleaning = cleaningFilter === 'all' || property.cleaningStatus === cleaningFilter;
      
      return matchesSearch && matchesStatus && matchesCleaning;
    });
  }, [searchQuery, statusFilter, cleaningFilter]);

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleView = (property: Property) => {
    navigate(`/properties/${property.id}`);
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
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="listed">Listed</SelectItem>
              <SelectItem value="unlisted">Unlisted</SelectItem>
            </SelectContent>
          </Select>
          <Select value={cleaningFilter} onValueChange={setCleaningFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Cleaning" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cleaning</SelectItem>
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

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        Showing {paginatedProperties.length} of {filteredProperties.length} properties
      </p>

      {/* Properties Grid/List */}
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
            />
          ))}
        </div>
      ) : (
        <div className="w-full">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <div className="min-w-[900px]">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 p-4 bg-muted/50 rounded-t-lg font-semibold text-sm text-foreground border-b border-border">
                <div className="col-span-1">Image</div>
                <div className="col-span-3">Property Name</div>
                <div className="col-span-1">Type</div>
                <div className="col-span-2">Location</div>
                <div className="col-span-2">Listing Status</div>
                <div className="col-span-1">Cleaning</div>
                <div className="col-span-1">Channels</div>
                <div className="col-span-1">Actions</div>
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
              />
            ))}
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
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
