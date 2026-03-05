import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { upcomingEvents } from '../data/resources';
import { Calendar, Clock, MapPin, Download, X, Filter } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { format, parseISO } from 'date-fns';

export function Events() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [showKidFriendlyOnly, setShowKidFriendlyOnly] = useState(false);
  const [showAccessibleOnly, setShowAccessibleOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories
  const categories = useMemo(() => {
    return Array.from(new Set(upcomingEvents.map(e => e.category)));
  }, []);

  // Filter events
  const filteredEvents = useMemo(() => {
    return upcomingEvents.filter(event => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(event.category)) {
        return false;
      }
      if (showFreeOnly && !event.isFree) return false;
      if (showKidFriendlyOnly && !event.isKidFriendly) return false;
      if (showAccessibleOnly && !event.isAccessible) return false;
      return true;
    });
  }, [selectedCategories, showFreeOnly, showKidFriendlyOnly, showAccessibleOnly]);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setShowFreeOnly(false);
    setShowKidFriendlyOnly(false);
    setShowAccessibleOnly(false);
  };

  const hasActiveFilters = selectedCategories.length > 0 || showFreeOnly || showKidFriendlyOnly || showAccessibleOnly;

  const addToGoogleCalendar = (event: typeof upcomingEvents[0]) => {
    const startDate = parseISO(event.date);
    const formattedDate = format(startDate, 'yyyyMMdd');
    const title = encodeURIComponent(event.title);
    const description = encodeURIComponent(event.description);
    const location = encodeURIComponent(event.location);
    
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${formattedDate}/${formattedDate}&details=${description}&location=${location}`;
    window.open(url, '_blank');
  };

  const addToAppleCalendar = (event: typeof upcomingEvents[0]) => {
    const startDate = parseISO(event.date);
    const formattedDate = format(startDate, "yyyyMMdd'T'HHmmss");
    
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${formattedDate}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:${event.description}`,
      `LOCATION:${event.location}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\n');

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${event.title}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="mb-4">Community Events Calendar</h1>
          <p className="text-muted-foreground">
            Discover upcoming events, workshops, and programs in your community
          </p>
        </motion.div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary" />
                <h3>Filter Events</h3>
              </div>
              <div className="flex items-center gap-2">
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-1" />
                    Clear All
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden"
                >
                  {showFilters ? 'Hide' : 'Show'} Filters
                </Button>
              </div>
            </div>

            <div className={`space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
              {/* Category Filters */}
              <div>
                <h4 className="mb-3">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map(category => (
                    <Badge
                      key={category}
                      variant={selectedCategories.includes(category) ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleCategory(category)}
                    >
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Attribute Filters */}
              <div>
                <h4 className="mb-3">Event Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="free"
                      checked={showFreeOnly}
                      onCheckedChange={(checked) => setShowFreeOnly(checked as boolean)}
                    />
                    <Label htmlFor="free" className="cursor-pointer">
                      Free Events
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="kidFriendly"
                      checked={showKidFriendlyOnly}
                      onCheckedChange={(checked) => setShowKidFriendlyOnly(checked as boolean)}
                    />
                    <Label htmlFor="kidFriendly" className="cursor-pointer">
                      Kid-Friendly
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="accessible"
                      checked={showAccessibleOnly}
                      onCheckedChange={(checked) => setShowAccessibleOnly(checked as boolean)}
                    />
                    <Label htmlFor="accessible" className="cursor-pointer">
                      Wheelchair Accessible
                    </Label>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-muted-foreground">
                Showing <strong>{filteredEvents.length}</strong> of <strong>{upcomingEvents.length}</strong> events
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">
                No events match your current filters.
              </p>
              <Button onClick={clearFilters}>Clear Filters</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary">{event.category}</Badge>
                      {event.isFree && <Badge className="bg-green-600">Free</Badge>}
                      {event.isKidFriendly && <Badge variant="outline">Kid-Friendly</Badge>}
                      {event.isAccessible && <Badge variant="outline">♿ Accessible</Badge>}
                    </div>

                    <h3 className="mb-3">{event.title}</h3>

                    <p className="text-sm text-muted-foreground mb-4 flex-1">{event.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                        <span>{format(parseISO(event.date), 'MMMM d, yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => addToGoogleCalendar(event)}
                        className="flex-1"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Google
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => addToAppleCalendar(event)}
                        className="flex-1"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Apple
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Additional Events Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <Card className="bg-muted/50">
            <CardContent className="p-8">
              <h2 className="mb-4">Want to Host an Event?</h2>
              <p className="text-muted-foreground mb-4">
                If you're planning a community event or program and would like it featured on our
                calendar, please let us know! We're always looking to highlight activities that bring
                our community together.
              </p>
              <Button asChild>
                <a href="mailto:events@thearbor.org">
                  Submit Your Event
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
