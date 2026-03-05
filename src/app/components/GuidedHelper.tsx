import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, CheckCircle2, Phone, Mail, MapPin, Info } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { resources, Resource } from '../data/resources';

type NeedCategory = 
  | 'food' 
  | 'housing' 
  | 'mental-health' 
  | 'legal' 
  | 'youth' 
  | 'senior' 
  | 'healthcare'
  | 'employment'
  | 'education';

interface NeedOption {
  id: NeedCategory;
  label: string;
  description: string;
  icon: string;
}

const needOptions: NeedOption[] = [
  { id: 'food', label: 'Food', description: 'Food pantries, meals, nutrition programs', icon: '🍽️' },
  { id: 'housing', label: 'Housing', description: 'Emergency shelter, transitional housing, rental assistance', icon: '🏠' },
  { id: 'mental-health', label: 'Mental Health', description: 'Counseling, therapy, crisis support', icon: '💚' },
  { id: 'legal', label: 'Legal Help', description: 'Free legal aid, tenant rights, family law', icon: '⚖️' },
  { id: 'youth', label: 'Youth Programs', description: 'After-school, mentoring, activities for kids', icon: '🎨' },
  { id: 'senior', label: 'Senior Support', description: 'Services for seniors 55+', icon: '👴' },
  { id: 'healthcare', label: 'Healthcare', description: 'Medical, dental, vision services', icon: '🏥' },
  { id: 'employment', label: 'Job Help', description: 'Job training, resume help, career services', icon: '💼' },
  { id: 'education', label: 'Education', description: 'Tutoring, GED, ESL, computer skills', icon: '📚' },
];

const categoryMapping: Record<NeedCategory, string[]> = {
  'food': ['Food Assistance'],
  'housing': ['Housing'],
  'mental-health': ['Mental Health'],
  'legal': ['Legal Aid'],
  'youth': ['Youth Services'],
  'senior': ['Senior Services'],
  'healthcare': ['Healthcare'],
  'employment': ['Employment'],
  'education': ['Education'],
};

export function GuidedHelper() {
  const [step, setStep] = useState<'intro' | 'selection' | 'results'>('intro');
  const [selectedNeed, setSelectedNeed] = useState<NeedCategory | null>(null);
  const [matchedResources, setMatchedResources] = useState<Resource[]>([]);

  const handleNeedSelect = (needId: NeedCategory) => {
    setSelectedNeed(needId);
    const categories = categoryMapping[needId];
    const matches = resources.filter(r => categories.includes(r.category));
    setMatchedResources(matches);
    setStep('results');
  };

  const handleReset = () => {
    setStep('intro');
    setSelectedNeed(null);
    setMatchedResources([]);
  };

  return (
    <div className="min-h-[600px]">
      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="mb-8">
              <h2 className="mb-4">What do you need today?</h2>
              <p className="text-muted-foreground">
                Let us help you find the right resources. Select what you're looking for, and we'll show you the best matches in our community.
              </p>
            </div>
            <Button
              size="lg"
              onClick={() => setStep('selection')}
              className="group"
            >
              Get Started
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        )}

        {step === 'selection' && (
          <motion.div
            key="selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="mb-8 text-center">
              <h2 className="mb-2">Select what you need</h2>
              <p className="text-muted-foreground">Choose the category that best matches your situation</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {needOptions.map((option) => (
                <motion.button
                  key={option.id}
                  onClick={() => handleNeedSelect(option.id)}
                  className="p-6 rounded-lg border-2 border-border hover:border-primary bg-card text-left transition-all hover:shadow-md group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-4xl mb-3">{option.icon}</div>
                  <h3 className="mb-1 group-hover:text-primary transition-colors">{option.label}</h3>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </motion.button>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button variant="outline" onClick={handleReset}>
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back
              </Button>
            </div>
          </motion.div>
        )}

        {step === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="mb-2">
                    {matchedResources.length} {matchedResources.length === 1 ? 'Resource' : 'Resources'} Found
                  </h2>
                  <p className="text-muted-foreground">
                    Here are the best matches for{' '}
                    <strong>{needOptions.find(o => o.id === selectedNeed)?.label}</strong>
                  </p>
                </div>
                <Button variant="outline" onClick={() => setStep('selection')}>
                  <ArrowLeft className="mr-2 w-4 h-4" />
                  Change
                </Button>
              </div>
            </div>

            {matchedResources.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    No resources found for this category. Please try another option or browse all resources.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {matchedResources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <CardHeader className="bg-muted/50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <CardTitle>{resource.name}</CardTitle>
                              {resource.isOpenNow && (
                                <Badge variant="default" className="bg-green-600">
                                  Open Now
                                </Badge>
                              )}
                            </div>
                            <CardDescription>{resource.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <h4 className="mb-2 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-primary" />
                                Services Offered
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {resource.services.map((service, idx) => (
                                  <Badge key={idx} variant="secondary">
                                    {service}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {resource.eligibility && (
                              <div>
                                <h4 className="mb-2 flex items-center gap-2">
                                  <Info className="w-4 h-4 text-primary" />
                                  Eligibility
                                </h4>
                                <p className="text-sm text-muted-foreground">{resource.eligibility}</p>
                              </div>
                            )}
                          </div>

                          <div className="space-y-3">
                            <div>
                              <h4 className="mb-2">How to Contact</h4>
                              <div className="space-y-2">
                                <a
                                  href={`tel:${resource.phone}`}
                                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                                >
                                  <Phone className="w-4 h-4" />
                                  {resource.phone}
                                </a>
                                <a
                                  href={`mailto:${resource.email}`}
                                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                                >
                                  <Mail className="w-4 h-4" />
                                  {resource.email}
                                </a>
                                <div className="flex items-start gap-2 text-sm">
                                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                  <span>{resource.address}</span>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="mb-1">Hours</h4>
                              <p className="text-sm text-muted-foreground">{resource.hours}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            <div className="mt-8 text-center">
              <Button onClick={handleReset}>
                Start Over
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
