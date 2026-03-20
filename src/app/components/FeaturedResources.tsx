import { motion } from 'motion/react';
import { resources } from '../data/resources';
import { Phone, Mail, MapPin, ExternalLink, Clock } from 'lucide-react';
import { Link } from 'react-router';

export function FeaturedResources() {
  const featuredResources = resources.filter((r) => r.isFeatured);

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Featured Resources</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted mental health and basic-needs services you can access right now
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={resource.image}
                  alt={resource.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="inline-block bg-secondary/50 text-primary px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {resource.category}
                </div>
                
                <h3 className="mb-3">{resource.name}</h3>
                
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {resource.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <span>{resource.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                    <span>{resource.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                    <span>{resource.hours}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.services.slice(0, 3).map((service) => (
                    <span
                      key={service}
                      className="bg-muted text-foreground px-2 py-1 rounded text-xs"
                    >
                      {service}
                    </span>
                  ))}
                  {resource.services.length > 3 && (
                    <span className="bg-muted text-foreground px-2 py-1 rounded text-xs">
                      +{resource.services.length - 3} more
                    </span>
                  )}
                </div>

                <Link
                  to={`/resources?id=${resource.id}`}
                  className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
                >
                  Learn More
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            View All Resources
          </Link>
        </div>
      </div>
    </section>
  );
}
