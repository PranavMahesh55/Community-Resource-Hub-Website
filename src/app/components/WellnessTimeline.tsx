import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, Plus, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type Habit = {
  id: string;
  title: string;
  time: string;
  duration: string;
  category: 'social' | 'solo' | 'professional' | 'movement';
  color: string;
  colorLight: string;
  emoji: string;
  day: number;
};

const categoryColors: Record<Habit['category'], { color: string; light: string }> = {
  social: { color: 'var(--haven-sky)', light: 'var(--haven-sky-light)' },
  solo: { color: 'var(--haven-lavender)', light: 'var(--haven-lavender-light)' },
  professional: { color: 'var(--haven-sage)', light: 'var(--haven-sage-light)' },
  movement: { color: 'var(--haven-rose)', light: 'var(--haven-rose-light)' },
};

const defaultHabits: Habit[] = [
  { id: '1', title: 'Morning Mindfulness', time: '7:00 AM', duration: '10 min', category: 'solo', color: 'var(--haven-lavender)', colorLight: 'var(--haven-lavender-light)', emoji: '🧘', day: 0 },
  { id: '2', title: 'Walking Group', time: '6:00 PM', duration: '1 hr', category: 'social', color: 'var(--haven-sky)', colorLight: 'var(--haven-sky-light)', emoji: '🚶', day: 1 },
  { id: '3', title: 'Therapy Drop-in', time: '12:00 PM', duration: '1 hr', category: 'professional', color: 'var(--haven-sage)', colorLight: 'var(--haven-sage-light)', emoji: '💬', day: 2 },
  { id: '4', title: 'Journaling', time: '9:00 PM', duration: '15 min', category: 'solo', color: 'var(--haven-lavender)', colorLight: 'var(--haven-lavender-light)', emoji: '📓', day: 3 },
  { id: '5', title: 'Community Yoga', time: '9:00 AM', duration: '1 hr', category: 'movement', color: 'var(--haven-rose)', colorLight: 'var(--haven-rose-light)', emoji: '🧘‍♀️', day: 5 },
  { id: '6', title: 'Coffee with Friend', time: '11:00 AM', duration: '1 hr', category: 'social', color: 'var(--haven-sky)', colorLight: 'var(--haven-sky-light)', emoji: '☕', day: 6 },
];

const suggestions = [
  { title: 'Breathing Break', emoji: '💨', duration: '5 min', category: 'solo' as const },
  { title: 'Support Group', emoji: '🫂', duration: '1.5 hr', category: 'social' as const },
  { title: 'Nature Walk', emoji: '🌿', duration: '30 min', category: 'movement' as const },
  { title: 'Sleep Ritual', emoji: '🌙', duration: '30 min', category: 'solo' as const },
];

export function WellnessTimeline() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);
  const [hoveredHabit, setHoveredHabit] = useState<string | null>(null);

  function removeHabit(id: string) {
    setHabits((h) => h.filter((x) => x.id !== id));
  }

  function addSuggestion(s: typeof suggestions[0]) {
    const cat = categoryColors[s.category];
    const newHabit: Habit = {
      id: Date.now().toString(),
      title: s.title,
      time: '10:00 AM',
      duration: s.duration,
      category: s.category,
      color: cat.color,
      colorLight: cat.light,
      emoji: s.emoji,
      day: Math.floor(Math.random() * 7),
    };
    setHabits((h) => [...h, newHabit]);
  }

  const weekLabel = weekOffset === 0
    ? 'This Week'
    : weekOffset === 1
    ? 'Next Week'
    : `In ${weekOffset} weeks`;

  return (
    <div className="space-y-6">
      {/* Nudge banner */}
      <AnimatePresence>
        {!nudgeDismissed && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="flex items-start gap-3 p-4 rounded-2xl"
            style={{ background: 'var(--haven-amber-light)', border: '1px solid var(--haven-amber)' }}
          >
            <Bell className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--haven-amber)' }} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">Gentle reminder 🌱</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                You haven't had a social activity in <strong>12 days</strong> — here's one near you this weekend: Community Board Game Night, Saturday 2 PM, free.
              </p>
              <button
                className="mt-2 text-xs font-semibold underline"
                style={{ color: 'var(--haven-amber)' }}
                onClick={() => {}}
              >
                Add to my calendar →
              </button>
            </div>
            <button onClick={() => setNudgeDismissed(true)} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Week selector */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">{weekLabel}</h3>
        <div className="flex items-center gap-1">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
            className="p-2 rounded-xl hover:bg-muted transition-colors disabled:opacity-30"
            disabled={weekOffset === 0}>
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setWeekOffset((w) => w + 1)}
            className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </motion.button>
        </div>
      </div>

      {/* Week grid */}
      <div className="grid grid-cols-7 gap-2">
        {DAYS.map((day, i) => {
          const dayHabits = habits.filter((h) => h.day === i);
          return (
            <div key={day} className="flex flex-col gap-1">
              <div className="text-center text-xs font-semibold text-muted-foreground pb-1">{day}</div>
              <div className="flex flex-col gap-1.5 min-h-24">
                {dayHabits.map((habit) => (
                  <motion.div
                    key={habit.id}
                    layoutId={habit.id}
                    whileHover={{ scale: 1.04, zIndex: 10 }}
                    onHoverStart={() => setHoveredHabit(habit.id)}
                    onHoverEnd={() => setHoveredHabit(null)}
                    className="relative p-2 rounded-xl cursor-pointer text-center"
                    style={{ background: habit.colorLight, border: `1px solid ${habit.color}30` }}
                  >
                    <div className="text-base">{habit.emoji}</div>
                    <div className="text-xs font-medium mt-0.5 leading-snug" style={{ color: habit.color }}>
                      <span className="hidden sm:block">{habit.title}</span>
                    </div>
                    <AnimatePresence>
                      {hoveredHabit === habit.id && (
                        <motion.button
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          onClick={() => removeHabit(habit.id)}
                          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-destructive text-white flex items-center justify-center"
                        >
                          <X className="w-2.5 h-2.5" />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded view for selected day */}
      <div className="mt-2">
        <h4 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Scheduled this week
        </h4>
        <div className="space-y-2">
          {habits.map((habit) => (
            <motion.div
              key={habit.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-center gap-3 p-3 rounded-2xl"
              style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--haven-card-shadow)' }}
            >
              <span
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
                style={{ background: habit.colorLight }}
              >
                {habit.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-foreground">{habit.title}</div>
                <div className="text-xs text-muted-foreground">{DAYS[habit.day]} · {habit.time} · {habit.duration}</div>
              </div>
              <span
                className="hidden sm:block text-xs font-medium px-2 py-0.5 rounded-full capitalize"
                style={{ background: habit.colorLight, color: habit.color }}
              >
                {habit.category}
              </span>
              <button onClick={() => removeHabit(habit.id)} className="text-muted-foreground/40 hover:text-destructive transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <h4 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5" /> Suggested micro-habits
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {suggestions.map((s) => {
            const cat = categoryColors[s.category];
            return (
              <motion.button
                key={s.title}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => addSuggestion(s)}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl text-center transition-all"
                style={{ background: cat.light, border: `1px solid ${cat.color}30` }}
              >
                <span className="text-xl">{s.emoji}</span>
                <span className="text-xs font-semibold leading-snug" style={{ color: cat.color }}>{s.title}</span>
                <span className="text-xs text-muted-foreground">{s.duration}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
