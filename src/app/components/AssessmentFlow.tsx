import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { ChevronRight, ChevronLeft, RotateCcw, ArrowRight } from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
} from 'recharts';

/* ─── Question data ─── */
const categories = [
  {
    id: 'stress',
    emoji: '🔥',
    label: 'Stress & Burnout',
    color: 'var(--haven-rose)',
    colorLight: 'var(--haven-rose-light)',
    question: 'How drained do you feel after a typical day lately?',
    low: 'Running on empty',
    high: 'Plenty of energy',
    options: [
      { value: 1, label: 'Completely exhausted', emoji: '😩' },
      { value: 2, label: 'Often drained', emoji: '😔' },
      { value: 3, label: 'Hit or miss', emoji: '😐' },
      { value: 4, label: 'Mostly okay', emoji: '🙂' },
      { value: 5, label: 'Energized & present', emoji: '✨' },
    ],
  },
  {
    id: 'social',
    emoji: '🤝',
    label: 'Social Connection',
    color: 'var(--haven-sky)',
    colorLight: 'var(--haven-sky-light)',
    question: 'How connected do you feel to people around you right now?',
    low: 'Isolated',
    high: 'Well-connected',
    options: [
      { value: 1, label: 'Completely alone', emoji: '😶‍🌫️' },
      { value: 2, label: 'Mostly isolated', emoji: '🫥' },
      { value: 3, label: 'Some connection', emoji: '👋' },
      { value: 4, label: 'Good support', emoji: '🤗' },
      { value: 5, label: 'Deeply connected', emoji: '💙' },
    ],
  },
  {
    id: 'anxiety',
    emoji: '🌊',
    label: 'Anxiety',
    color: 'var(--haven-plum)',
    colorLight: 'var(--haven-plum-light)',
    question: 'How often do racing thoughts or worry interrupt your daily life?',
    low: 'Constantly',
    high: 'Rarely',
    options: [
      { value: 1, label: 'Overwhelming worry', emoji: '😰' },
      { value: 2, label: 'Often anxious', emoji: '😟' },
      { value: 3, label: 'Sometimes anxious', emoji: '😅' },
      { value: 4, label: 'Mostly calm', emoji: '😌' },
      { value: 5, label: 'Grounded & steady', emoji: '🧘' },
    ],
  },
  {
    id: 'motivation',
    emoji: '⚡',
    label: 'Motivation',
    color: 'var(--haven-amber)',
    colorLight: 'var(--haven-amber-light)',
    question: 'How easy is it to find energy or enthusiasm for things you care about?',
    low: 'Very hard',
    high: 'Comes naturally',
    options: [
      { value: 1, label: 'Nothing appeals to me', emoji: '🪫' },
      { value: 2, label: 'Struggling to start', emoji: '😴' },
      { value: 3, label: 'Some days better', emoji: '🌤️' },
      { value: 4, label: 'Mostly motivated', emoji: '🔆' },
      { value: 5, label: 'Fired up & engaged', emoji: '🚀' },
    ],
  },
  {
    id: 'sleep',
    emoji: '🌙',
    label: 'Sleep Quality',
    color: 'var(--haven-lavender)',
    colorLight: 'var(--haven-lavender-light)',
    question: 'How has your sleep been over the past two weeks?',
    low: 'Very poor',
    high: 'Restful',
    options: [
      { value: 1, label: 'Barely sleeping', emoji: '🫠' },
      { value: 2, label: 'Often disrupted', emoji: '😵' },
      { value: 3, label: 'Inconsistent', emoji: '😑' },
      { value: 4, label: 'Mostly restful', emoji: '😴' },
      { value: 5, label: 'Deep, restorative', emoji: '🌟' },
    ],
  },
  {
    id: 'relationships',
    emoji: '❤️',
    label: 'Relationships',
    color: 'var(--haven-sage)',
    colorLight: 'var(--haven-sage-light)',
    question: 'How supported do you feel by the key relationships in your life?',
    low: 'Unsupported',
    high: 'Deeply supported',
    options: [
      { value: 1, label: 'Feeling unseen', emoji: '💔' },
      { value: 2, label: 'Some tension', emoji: '😤' },
      { value: 3, label: 'Managing okay', emoji: '🤝' },
      { value: 4, label: 'Feeling cared for', emoji: '🫂' },
      { value: 5, label: 'Deeply supported', emoji: '❤️' },
    ],
  },
];

/* ─── Result profiles ─── */
function getProfile(avg: number) {
  if (avg < 2.0) return {
    title: 'Navigating Rough Waters',
    subtitle: 'You\'re carrying a heavy load right now — and that\'s real.',
    description: 'It sounds like multiple areas of your wellbeing are feeling stretched thin. This is exactly when proactive support makes the biggest difference. You don\'t have to navigate this alone.',
    color: 'var(--haven-rose)',
    gradient: 'linear-gradient(135deg, #e89080 0%, #a06ab0 100%)',
    cta: 'Show me support near me',
  };
  if (avg < 3.0) return {
    title: 'Carrying a Heavy Pack',
    subtitle: 'You\'re moving forward, but the weight is real.',
    description: 'You\'re managing, but some areas are quietly draining your reserves. Addressing these now — before they compound — is the smartest thing you can do for yourself.',
    color: 'var(--haven-amber)',
    gradient: 'linear-gradient(135deg, #e8a850 0%, #e89080 100%)',
    cta: 'Find the right fit for me',
  };
  if (avg < 4.0) return {
    title: 'Finding Your Footing',
    subtitle: 'You\'re in a good place to build real resilience.',
    description: 'You\'re doing reasonably well, but there are pockets of your life that could use a little attention. Maintenance now means you\'ll have a foundation to stand on when things get harder.',
    color: 'var(--haven-sky)',
    gradient: 'linear-gradient(135deg, #6ba8d4 0%, #7b6fd4 100%)',
    cta: 'Explore what\'s near me',
  };
  return {
    title: 'Thriving With Intention',
    subtitle: 'You\'re in a genuinely healthy place right now.',
    description: 'Your scores reflect someone who is actively tending to their wellbeing. Explore community activities and resources that help you sustain this momentum and give back to others.',
    color: 'var(--haven-sage)',
    gradient: 'linear-gradient(135deg, #5ba68a 0%, #6ba8d4 100%)',
    cta: 'Explore community activities',
  };
}

/* ─── Component ─── */
export function AssessmentFlow() {
  const [step, setStep] = useState(0); // 0 = intro
  const [scores, setScores] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [showResults, setShowResults] = useState(false);

  const currentCategory = categories[step - 1];
  const totalSteps = categories.length;
  const progress = step === 0 ? 0 : (step / totalSteps) * 100;

  function handleSelect(value: number) {
    setSelected(value);
  }

  function handleNext() {
    if (step === 0) {
      setDirection(1);
      setStep(1);
      return;
    }
    if (selected === null) return;
    const newScores = { ...scores, [currentCategory.id]: selected };
    setScores(newScores);
    setSelected(null);
    setDirection(1);
    if (step === totalSteps) {
      setShowResults(true);
    } else {
      setStep(step + 1);
    }
  }

  function handleBack() {
    if (step <= 1) { setStep(0); setSelected(null); return; }
    setDirection(-1);
    setSelected(scores[categories[step - 2].id] ?? null);
    setStep(step - 1);
  }

  function handleRestart() {
    setStep(0);
    setScores({});
    setSelected(null);
    setShowResults(false);
    setDirection(1);
  }

  const avgScore = Object.values(scores).length
    ? Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length
    : 0;
  const profile = getProfile(avgScore);

  const radarData = categories.map((c) => ({
    category: c.label.split(' ')[0],
    score: scores[c.id] ?? 0,
    fullMark: 5,
  }));

  /* ─── Results Screen ─── */
  if (showResults) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[80vh] flex flex-col items-center px-4 py-16"
      >
        {/* GPS Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          className="w-full max-w-2xl rounded-3xl overflow-hidden mb-8"
          style={{ boxShadow: 'var(--haven-card-hover)' }}
        >
          <div
            className="p-8 pb-4 text-white"
            style={{ background: profile.gradient }}
          >
            <div className="text-sm font-medium opacity-80 mb-2 tracking-wide uppercase">Your Emotional GPS</div>
            <h2 className="text-3xl font-bold mb-1">{profile.title}</h2>
            <p className="opacity-90 text-lg">{profile.subtitle}</p>
          </div>

          {/* Radar */}
          <div className="bg-card/90 backdrop-blur-sm p-6">
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="category" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke={profile.color}
                  fill={profile.color}
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>

            {/* Category scores */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
              {categories.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-2 p-2.5 rounded-xl"
                  style={{ background: c.colorLight }}
                >
                  <span className="text-lg">{c.emoji}</span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-foreground truncate">{c.label}</div>
                    <div className="flex gap-0.5 mt-0.5">
                      {[1, 2, 3, 4, 5].map((d) => (
                        <div
                          key={d}
                          className="h-1 flex-1 rounded-full"
                          style={{ background: d <= (scores[c.id] ?? 0) ? c.color : 'var(--border)' }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-lg text-center mb-8"
        >
          <p className="text-muted-foreground leading-relaxed">{profile.description}</p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 items-center"
        >
          <Link
            to="/resources"
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-white transition-all hover:scale-105 active:scale-95"
            style={{ background: profile.gradient }}
          >
            {profile.cta} <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/events"
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold bg-muted text-foreground hover:bg-muted/80 transition-colors"
          >
            See my wellness calendar
          </Link>
          <button
            onClick={handleRestart}
            className="flex items-center gap-1.5 px-4 py-3.5 rounded-2xl text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Retake
          </button>
        </motion.div>
      </motion.div>
    );
  }

  /* ─── Intro Screen ─── */
  if (step === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-16 text-center"
      >
        {/* Decorative orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-20 left-[15%] w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: 'var(--haven-lavender)' }} />
          <div className="absolute bottom-20 right-[10%] w-64 h-64 rounded-full opacity-15 blur-3xl" style={{ background: 'var(--haven-rose)' }} />
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-8 shadow-xl"
          style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-rose) 100%)' }}
        >
          🧭
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold mb-4 text-foreground"
        >
          Your Emotional Check-In
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-md leading-relaxed mb-10"
        >
          6 quick questions — no jargon, no judgment. Just an honest look at where you are right now, so we can point you toward what actually helps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((c) => (
            <span
              key={c.id}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
              style={{ background: c.colorLight, color: c.color }}
            >
              {c.emoji} {c.label}
            </span>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleNext}
          className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white text-lg shadow-lg"
          style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)' }}
        >
          Begin <ChevronRight className="w-5 h-5" />
        </motion.button>
        <p className="mt-4 text-xs text-muted-foreground">Takes about 2 minutes · Completely private</p>
      </motion.div>
    );
  }

  /* ─── Question Screen ─── */
  return (
    <div className="min-h-[80vh] flex flex-col px-4 py-10">
      {/* Progress */}
      <div className="max-w-xl mx-auto w-full mb-8">
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
          <button
            onClick={handleBack}
            className="flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <span>{step} of {totalSteps}</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: currentCategory.color }}
            initial={{ width: `${((step - 1) / totalSteps) * 100}%` }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: direction * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -40 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="max-w-xl mx-auto w-full flex flex-col"
        >
          {/* Category badge */}
          <div className="flex items-center gap-2 mb-6">
            <span
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl"
              style={{ background: currentCategory.colorLight }}
            >
              {currentCategory.emoji}
            </span>
            <span className="text-sm font-semibold" style={{ color: currentCategory.color }}>
              {currentCategory.label}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 leading-snug">
            {currentCategory.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-10">
            {currentCategory.options.map((opt) => (
              <motion.button
                key={opt.value}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(opt.value)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                  selected === opt.value
                    ? 'border-[var(--haven-lavender)] bg-[var(--haven-lavender-light)]'
                    : 'border-border bg-card hover:border-border/80 hover:bg-muted/30'
                }`}
              >
                <span className="text-2xl">{opt.emoji}</span>
                <span className={`font-medium ${selected === opt.value ? 'text-primary' : 'text-foreground'}`}>
                  {opt.label}
                </span>
                {selected === opt.value && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: 'var(--haven-lavender)' }}
                  >
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: selected ? 1.02 : 1 }}
            whileTap={{ scale: selected ? 0.97 : 1 }}
            onClick={handleNext}
            disabled={selected === null}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: selected ? `linear-gradient(135deg, ${currentCategory.color} 0%, var(--haven-plum) 100%)` : 'var(--muted)' }}
          >
            {step === totalSteps ? 'See My Results' : 'Continue'}
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
