import { motion } from 'motion/react';
import { Target, Users, Sparkles, Shield } from 'lucide-react';

export function InfoSection() {
  const features = [
    {
      icon: Target,
      title: 'Easy to Navigate',
      description:
        'Find exactly what you need with our intuitive search and filtering system.',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description:
        'Built by the community, for the community. Everyone can contribute and help.',
    },
    {
      icon: Sparkles,
      title: 'Always Updated',
      description:
        'Our directory is regularly updated to ensure accurate and current information.',
    },
    {
      icon: Shield,
      title: 'Trusted Resources',
      description:
        'All resources are verified and vetted to ensure quality and reliability.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Use Community Connect?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted partner in finding and accessing community resources
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
