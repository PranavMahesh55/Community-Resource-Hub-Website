import { Search, TreeDeciduous, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export function Hero() {
  const stats = [
    { icon: TreeDeciduous, label: 'Resources', value: '50+' },
    { icon: Users, label: 'People Served', value: '10,000+' },
    { icon: Calendar, label: 'Events Monthly', value: '25+' },
  ];

  return (
    <div className="relative bg-gradient-to-br from-primary to-[#1a3a1a] text-white overflow-hidden">
      {/* Background Pattern - organic leaves */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 16H9v-2h5V9h2v5h5v2h-5v5h-2v-5zM25 63v4h-2v-4h-4v-2h4v-4h2v4h4v2h-4zm-8-33v-5h2v5h5v2h-5v5h-2v-5h-5v-2h5zm27 53v-4h2v4h4v2h-4v4h-2v-4h-4v-2h4zm15-20v-5h2v5h5v2h-5v5h-2v-5h-5v-2h5z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Growing Together Under The Arbor
          </h1>
          <p className="text-xl sm:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
            A place where our community gathers, grows, and flourishes. Discover resources, connect with services, and find support.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              to="/guide"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors shadow-lg"
            >
              <Search className="w-5 h-5" />
              Find Help Now
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 bg-secondary text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-colors border-2 border-white/20"
            >
              Browse Resources
            </Link>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <stat.icon className="w-8 h-8 mx-auto mb-3" />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
