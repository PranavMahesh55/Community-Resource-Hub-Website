import { motion } from 'motion/react';
import { Heart, Users, Package, BookOpen, HandHeart, Calendar } from 'lucide-react';

export function VolunteerSection() {
  const opportunities = [
    {
      icon: Package,
      title: 'Community Fridge Steward',
      organization: 'Mutual Aid Network',
      time: 'Weekends, 4 hours',
      description: 'Help restock community fridges and sort pantry donations.',
    },
    {
      icon: BookOpen,
      title: 'Resource Navigator',
      organization: '211 Helpline',
      time: 'Flexible hours',
      description: 'Support residents in identifying local food, housing, and utility resources.',
    },
    {
      icon: HandHeart,
      title: 'Peer Group Support',
      organization: 'NAMI',
      time: 'Weekly visits',
      description: 'Assist with support group logistics and welcome participants.',
    },
    {
      icon: Calendar,
      title: 'Outreach Event Lead',
      organization: 'Community Action Agency',
      time: 'Monthly events',
      description: 'Coordinate resource fairs focused on rent, utility, and crisis support access.',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            Get Involved
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Volunteer Opportunities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Make a difference in your community by volunteering your time and skills
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {opportunities.map((opportunity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <opportunity.icon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{opportunity.title}</h3>
              <p className="text-sm text-blue-600 mb-2">{opportunity.organization}</p>
              <p className="text-sm text-gray-500 mb-3">
                <Users className="w-3 h-3 inline mr-1" />
                {opportunity.time}
              </p>
              <p className="text-sm text-gray-600">{opportunity.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <a
            href="mailto:volunteer@communityconnect.org"
            className="inline-flex items-center gap-2 bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors shadow-lg"
          >
            <Heart className="w-5 h-5" />
            Sign Up to Volunteer
          </a>
        </motion.div>
      </div>
    </section>
  );
}
