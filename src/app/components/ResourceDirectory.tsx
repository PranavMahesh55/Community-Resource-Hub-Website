import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { resources, categories } from '../data/resources';
import { Search, Phone, Mail, MapPin, Clock, Globe, X, List, Map as MapIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { useSearchParams } from 'react-router';
import { ResourceMap } from './ResourceMap';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ResourceDirectory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedResource, setSelectedResource] = useState(
    initialId ? resources.find((r) => r.id === initialId) : null
  );
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesSearch =
        searchTerm === '' ||
        resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.services.some((s) =>
          s.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === 'All Categories' ||
        resource.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="mb-4">Resource Directory</h1>
          <p className="text-muted-foreground">
            Search and filter trusted mental health and basic-needs resources
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search 211, 988, NAMI, crisis text, housing, food, and more..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full text-base"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* View Toggle */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {filteredResources.length} of {resources.length} resources
          </div>
          
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'list' | 'map')}>
            <TabsList>
              <TabsTrigger value="list" className="gap-2">
                <List className="w-4 h-4" />
                List View
              </TabsTrigger>
              <TabsTrigger value="map" className="gap-2">
                <MapIcon className="w-4 h-4" />
                Map View
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Content */}
        {viewMode === 'map' ? (
          <ResourceMap resources={filteredResources} selectedResource={selectedResource} />
        ) : (
          <>
            {/* Resource Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedResource(resource)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {resource.category}
                    </Badge>
                    {resource.isOpenNow && (
                      <Badge className="bg-green-600 text-xs">Open Now</Badge>
                    )}
                  </div>

                  <h3 className="mb-2">{resource.name}</h3>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {resource.description}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                      <span className="line-clamp-1">{resource.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                      <span>{resource.phone}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Button variant="outline" className="w-full" size="sm">
                      View Details
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No resources found matching your criteria. Try adjusting your search or filters.
                </p>
              </div>
            )}
          </>
        )}

        {/* Resource Detail Modal */}
        {selectedResource && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedResource(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="bg-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedResource.image && (
                <div className="h-64 overflow-hidden">
                  <img
                    src={selectedResource.image}
                    alt={selectedResource.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {selectedResource.category}
                    </Badge>
                    {selectedResource.isOpenNow && (
                      <Badge className="bg-green-600">Open Now</Badge>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedResource(null)}
                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h2 className="mb-4">{selectedResource.name}</h2>

                <p className="text-muted-foreground mb-6">{selectedResource.description}</p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <div className="font-medium mb-1">Address</div>
                      <div className="text-muted-foreground">{selectedResource.address}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <div className="font-medium mb-1">Phone</div>
                      <a
                        href={`tel:${selectedResource.phone}`}
                        className="text-primary hover:underline"
                      >
                        {selectedResource.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <div className="font-medium mb-1">Email</div>
                      <a
                        href={`mailto:${selectedResource.email}`}
                        className="text-primary hover:underline"
                      >
                        {selectedResource.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <div className="font-medium mb-1">Website</div>
                      <a
                        href={`https://${selectedResource.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {selectedResource.website}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <div className="font-medium mb-1">Hours</div>
                      <div className="text-muted-foreground">{selectedResource.hours}</div>
                    </div>
                  </div>

                  {selectedResource.eligibility && (
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="font-medium mb-1">Eligibility Requirements</div>
                      <div className="text-sm text-muted-foreground">{selectedResource.eligibility}</div>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="mb-3">Services Offered</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedResource.services.map((service) => (
                      <Badge key={service} variant="outline">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
