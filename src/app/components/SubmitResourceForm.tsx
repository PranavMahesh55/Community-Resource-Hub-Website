import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { categories } from '../data/resources';
import { CheckCircle, Send } from 'lucide-react';
import { toast } from 'sonner';

export function SubmitResourceForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    organizationName: '',
    category: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    hours: '',
    services: '',
    contactName: '',
    contactEmail: '',
    additionalInfo: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    toast.success('Resource submitted successfully!', {
      description: 'Thank you for contributing to our community directory.',
    });

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        organizationName: '',
        category: '',
        description: '',
        address: '',
        phone: '',
        email: '',
        website: '',
        hours: '',
        services: '',
        contactName: '',
        contactEmail: '',
        additionalInfo: '',
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center bg-green-50 border-2 border-green-200 rounded-xl p-12"
          >
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Thank You for Your Submission!
            </h2>
            <p className="text-gray-600">
              We've received your resource submission and will review it shortly. Thank you for
              helping make our community resource directory more comprehensive.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Submit a Community Resource
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Help us build a more complete directory by sharing information about community
            resources and services.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Organization Information */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Organization Information
              </h2>

              <div>
                <Label htmlFor="organizationName">
                  Organization Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="organizationName"
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleChange}
                  required
                  placeholder="e.g., County Community Action Agency"
                />
              </div>

              <div>
                <Label htmlFor="category">
                  Category <span className="text-red-500">*</span>
                </Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  {categories.filter((c) => c !== 'All Categories').map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="description">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe the organization and services provided..."
                />
              </div>

              <div>
                <Label htmlFor="services">
                  Services Offered <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="services"
                  name="services"
                  value={formData.services}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Crisis counseling, peer support group, utility assistance (comma-separated)"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Please separate multiple services with commas
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Contact Information
              </h2>

              <div>
                <Label htmlFor="address">
                  Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="123 Main Street, City, State ZIP"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">
                    Phone <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <Label htmlFor="email">
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="info@organization.org"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  name="website"
                  type="url"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="www.organization.org"
                />
              </div>

              <div>
                <Label htmlFor="hours">
                  Hours of Operation <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="hours"
                  name="hours"
                  value={formData.hours}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Mon-Fri: 9AM-5PM"
                />
              </div>
            </div>

            {/* Submitter Information */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Your Information
              </h2>

              <div>
                <Label htmlFor="contactName">
                  Your Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactName"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div>
                <Label htmlFor="contactEmail">
                  Your Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactEmail"
                  name="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
                <p className="text-sm text-gray-500 mt-1">
                  We'll contact you if we need more information
                </p>
              </div>

              <div>
                <Label htmlFor="additionalInfo">Additional Information</Label>
                <Textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any additional information about this resource..."
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1 sm:flex-none">
                <Send className="w-4 h-4 mr-2" />
                Submit Resource
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setFormData({
                    organizationName: '',
                    category: '',
                    description: '',
                    address: '',
                    phone: '',
                    email: '',
                    website: '',
                    hours: '',
                    services: '',
                    contactName: '',
                    contactEmail: '',
                    additionalInfo: '',
                  })
                }
              >
                Clear Form
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
