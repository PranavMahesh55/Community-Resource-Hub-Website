import { motion } from 'motion/react';
import { DiscoverContent } from '../components/DiscoverContent';
import { BookOpen } from 'lucide-react';

export function Discover() {
  return (
    <div className="min-h-screen py-12 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 60% 0%, var(--haven-lavender-light) 0%, transparent 45%), radial-gradient(ellipse at 10% 80%, var(--haven-sage-light) 0%, transparent 40%)' }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{ background: 'var(--haven-lavender-light)', color: 'var(--haven-lavender)' }}
          >
            <BookOpen className="w-3.5 h-3.5" /> Discover
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Understand what you're feeling.
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
            Plain-language, destigmatizing content on stress, anxiety, sleep, relationships, and more. No clinical jargon. Just honest, helpful information.
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <DiscoverContent />
        </motion.div>
      </div>
    </div>
  );
}
