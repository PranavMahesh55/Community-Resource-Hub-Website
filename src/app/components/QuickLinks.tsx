import { motion } from 'motion/react';
import { Phone, MessageCircle, AlertCircle, Book, Users, Heart } from 'lucide-react';

export function QuickLinks() {
  const quickLinks = [
    {
      icon: AlertCircle,
      title: '988 Lifeline',
      description: 'Call or chat 24/7 for immediate emotional support',
      link: 'tel:988',
      color: 'bg-red-100 text-red-700',
      bgColor: 'bg-red-50',
    },
    {
      icon: Phone,
      title: '211 Helpline',
      description: 'Connect to food, rent, utility, and local services',
      link: 'tel:211',
      color: 'bg-blue-100 text-blue-700',
      bgColor: 'bg-blue-50',
    },
    {
      icon: MessageCircle,
      title: 'Crisis Text Line',
      description: 'Text HOME to 741741 for text-based crisis support',
      link: 'sms:741741',
      color: 'bg-green-100 text-green-700',
      bgColor: 'bg-green-50',
    },
    {
      icon: Users,
      title: 'NAMI Support',
      description: 'Peer groups and family education resources',
      link: 'https://www.nami.org',
      color: 'bg-orange-100 text-orange-700',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Book,
      title: 'Community Fridge',
      description: 'Find local no-barrier food sharing locations',
      link: '/resources',
      color: 'bg-pink-100 text-pink-700',
      bgColor: 'bg-pink-50',
    },
    {
      icon: Heart,
      title: 'Housing & Utilities',
      description: 'Get rent and energy bill support through CAA',
      link: '/resources',
      color: 'bg-purple-100 text-purple-700',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Quick Access Resources
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fast pathways to trusted mental health and basic-needs support
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${link.bgColor} border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all hover:scale-105`}
            >
              <div className={`${link.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <link.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{link.title}</h3>
              <p className="text-sm text-gray-600">{link.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
