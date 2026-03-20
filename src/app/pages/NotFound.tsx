import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Compass, ArrowRight } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ background: 'var(--haven-lavender)' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full blur-3xl opacity-15"
          style={{ background: 'var(--haven-rose)' }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-8"
          style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-rose) 100%)', boxShadow: 'var(--haven-glow)' }}
        >
          <Compass className="w-10 h-10 text-white" />
        </motion.div>

        <h1
          className="text-8xl font-black mb-4"
          style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-rose) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
        >
          404
        </h1>
        <h2 className="text-2xl font-bold text-foreground mb-3">
          You've wandered off the map.
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          This page doesn't exist — but your wellbeing journey does. Let's get you back on course.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-white transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)' }}
          >
            Take me home <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/guide"
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold bg-muted text-foreground hover:bg-muted/80 transition-colors"
          >
            Start assessment
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

