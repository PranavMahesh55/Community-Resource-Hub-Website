import { motion } from 'motion/react';
import { WellnessTimeline } from '../components/WellnessTimeline';
import { CalendarDays, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export function Events() {
  return (
    <div className="min-h-screen py-12 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 30% 0%, var(--haven-sage-light) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, var(--haven-lavender-light) 0%, transparent 40%)' }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{ background: 'var(--haven-sage-light)', color: 'var(--haven-sage)' }}
          >
            📅 Wellness Calendar
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
            Your wellbeing, scheduled.
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Maintenance, not emergency care. Small habits, scheduled intentionally, make a measurable difference over time.
          </p>
        </motion.div>

        {/* Philosophy chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {[
            { emoji: '🌱', text: 'Preventative, not reactive' },
            { emoji: '⏱️', text: 'Fits your schedule' },
            { emoji: '🤫', text: 'Gentle nudges, not alarms' },
            { emoji: '📈', text: 'Track emotional drift over time' },
          ].map((chip) => (
            <span
              key={chip.text}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-muted text-muted-foreground"
            >
              {chip.emoji} {chip.text}
            </span>
          ))}
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-6 rounded-3xl mb-10"
          style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--haven-card-shadow)' }}
        >
          <div className="flex items-center gap-2 mb-6">
            <CalendarDays className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">My Wellness Week</h2>
          </div>
          <WellnessTimeline />
        </motion.div>

        {/* Take assessment CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6"
          style={{ background: 'linear-gradient(135deg, var(--haven-lavender-light) 0%, var(--haven-sage-light) 100%)', border: '1px solid var(--border)' }}
        >
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)' }}>
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-bold text-foreground mb-1">Get personalized habit suggestions</h3>
            <p className="text-sm text-muted-foreground">
              Take the 2-minute emotional check-in and HAVEN will populate your calendar with habits matched to your specific wellbeing needs.
            </p>
          </div>
          <Link
            to="/guide"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-white text-sm flex-shrink-0 transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)' }}
          >
            Take assessment <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
