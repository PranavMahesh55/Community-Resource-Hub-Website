import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Resource } from '../data/resources';
import { Phone, Mail, MapPin, ExternalLink, Navigation } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

// Fix for default marker icon
const defaultIcon = L.divIcon({
  className: 'custom-marker-icon',
  html: '<div style="width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;">📍</div>',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -30],
});

interface ResourceMapProps {
  resources: Resource[];
  selectedResource?: Resource | null;
}

function MapController({ 
  resources, 
  selectedResource, 
  userLocation 
}: { 
  resources: Resource[]; 
  selectedResource?: Resource | null;
  userLocation?: [number, number] | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedResource && selectedResource.coordinates) {
      map.setView(selectedResource.coordinates, 14, { animate: true });
    } else if (userLocation) {
      map.setView(userLocation, 12, { animate: true });
    } else if (resources.length > 0) {
      const bounds = resources
        .filter(r => r.coordinates)
        .map(r => r.coordinates as [number, number]);
      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [selectedResource, userLocation, resources, map]);

  return null;
}

export function ResourceMap({ resources, selectedResource }: ResourceMapProps) {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);
  
  const resourcesWithCoords = resources.filter(r => r.coordinates);
  
  // Default center (Springfield, IL)
  const defaultCenter: [number, number] = [39.7817, -89.6501];

  const findNearMe = () => {
    if ('geolocation' in navigator) {
      setLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [
            position.coords.latitude,
            position.coords.longitude,
          ];
          setUserLocation(coords);
          setLocating(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocating(false);
          alert('Unable to get your location. Please check your browser settings.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  const userLocationIcon = L.divIcon({
    className: 'custom-marker-icon',
    html: '<div style="width: 40px; height: 40px; background-color: #3b82f6; display: flex; align-items: center; justify-content: center; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">📍</div>',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

  return (
    <div className="relative h-[600px] rounded-lg overflow-hidden border">
      <div className="absolute top-4 right-4 z-[1000]">
        <Button
          onClick={findNearMe}
          disabled={locating}
          className="shadow-lg"
        >
          <Navigation className="w-4 h-4 mr-2" />
          {locating ? 'Locating...' : 'Near Me'}
        </Button>
      </div>

      <MapContainer
        center={defaultCenter}
        zoom={12}
        className="h-full w-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapController 
          resources={resourcesWithCoords} 
          selectedResource={selectedResource}
          userLocation={userLocation}
        />

        {/* User location marker */}
        {userLocation && (
          <Marker position={userLocation} icon={userLocationIcon}>
            <Popup>
              <div className="p-2">
                <p className="font-semibold">Your Location</p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Resource markers */}
        {resourcesWithCoords.map((resource) => (
          <Marker
            key={resource.id}
            position={resource.coordinates as [number, number]}
            icon={defaultIcon}
          >
            <Popup maxWidth={300}>
              <div className="py-2">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold pr-2">{resource.name}</h3>
                  {resource.isOpenNow && (
                    <Badge className="bg-green-600 text-white text-xs whitespace-nowrap">
                      Open Now
                    </Badge>
                  )}
                </div>
                
                <Badge variant="secondary" className="mb-2 text-xs">
                  {resource.category}
                </Badge>

                <p className="text-sm text-muted-foreground mb-3">
                  {resource.description.slice(0, 100)}...
                </p>

                <div className="space-y-1 text-sm mb-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <span className="text-xs">{resource.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 flex-shrink-0 text-muted-foreground" />
                    <a href={`tel:${resource.phone}`} className="text-xs hover:text-primary">
                      {resource.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3 flex-shrink-0 text-muted-foreground" />
                    <a href={`mailto:${resource.email}`} className="text-xs hover:text-primary">
                      {resource.email}
                    </a>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground mb-2">
                  <strong>Hours:</strong> {resource.hours}
                </div>

                {resource.eligibility && (
                  <div className="text-xs text-muted-foreground mb-3">
                    <strong>Eligibility:</strong> {resource.eligibility}
                  </div>
                )}

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(resource.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  Get Directions
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
