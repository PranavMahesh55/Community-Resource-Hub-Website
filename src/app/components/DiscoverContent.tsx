import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, ChevronRight, ArrowUpRight, BookOpen, Users, Building2 } from 'lucide-react';

const categories = [
  {
    id: 'stress',
    emoji: '🔥',
    title: 'Stress & Burnout',
    color: 'var(--haven-rose)',
    light: 'var(--haven-rose-light)',
    teaser: 'Your nervous system on overdrive — here\'s how to turn it down.',
    articles: [
      { title: 'What is burnout — and are you experiencing it?', readTime: '4 min', type: 'explainer' },
      { title: 'The science of "just 5 minutes": micro-rest that actually works', readTime: '3 min', type: 'tip' },
      { title: 'Setting boundaries without the guilt', readTime: '6 min', type: 'guide' },
    ],
  },
  {
    id: 'anxiety',
    emoji: '🌊',
    title: 'Anxiety',
    color: 'var(--haven-plum)',
    light: 'var(--haven-plum-light)',
    teaser: 'Anxiety is information — learning to read it changes everything.',
    articles: [
      { title: 'What\'s normal worry vs. clinical anxiety?', readTime: '5 min', type: 'explainer' },
      { title: '5-4-3-2-1: The grounding technique that works anywhere', readTime: '2 min', type: 'tip' },
      { title: 'Recognizing anxiety in your body before your mind does', readTime: '4 min', type: 'guide' },
    ],
  },
  {
    id: 'sleep',
    emoji: '🌙',
    title: 'Sleep',
    color: 'var(--haven-lavender)',
    light: 'var(--haven-lavender-light)',
    teaser: 'Poor sleep touches everything — here\'s how to reclaim it.',
    articles: [
      { title: 'Sleep hygiene: what actually works (and what\'s a myth)', readTime: '5 min', type: 'explainer' },
      { title: 'The wind-down ritual that takes 15 minutes', readTime: '3 min', type: 'tip' },
      { title: 'How alcohol, screens, and caffeine wreck your sleep', readTime: '4 min', type: 'guide' },
    ],
  },
  {
    id: 'connection',
    emoji: '🤝',
    title: 'Loneliness',
    color: 'var(--haven-sky)',
    light: 'var(--haven-sky-light)',
    teaser: 'Loneliness is a health issue — and it\'s more common than you think.',
    articles: [
      { title: 'The loneliness epidemic: why it\'s not just in your head', readTime: '5 min', type: 'explainer' },
      { title: 'How to reconnect when social feels overwhelming', readTime: '4 min', type: 'guide' },
      { title: 'Weak ties: why casual connections matter more than you know', readTime: '3 min', type: 'tip' },
    ],
  },
  {
    id: 'motivation',
    emoji: '⚡',
    title: 'Low Motivation',
    color: 'var(--haven-amber)',
    light: 'var(--haven-amber-light)',
    teaser: 'Loss of drive is often a symptom, not a character flaw.',
    articles: [
      { title: 'Distinguishing laziness from depression-related low energy', readTime: '4 min', type: 'explainer' },
      { title: 'Behavioral activation: how tiny actions restart your engine', readTime: '3 min', type: 'tip' },
      { title: 'Finding your "why" when everything feels pointless', readTime: '5 min', type: 'guide' },
    ],
  },
  {
    id: 'relationships',
    emoji: '❤️',
    title: 'Relationships',
    color: 'var(--haven-sage)',
    light: 'var(--haven-sage-light)',
    teaser: 'Our relationships shape our mental health more than almost anything else.',
    articles: [
      { title: 'Recognizing codependency vs. healthy closeness', readTime: '5 min', type: 'explainer' },
      { title: 'How to have the hard conversation', readTime: '4 min', type: 'guide' },
      { title: 'When to recommend therapy to someone you love', readTime: '3 min', type: 'tip' },
    ],
  },
];

const typeStyles: Record<string, { label: string; color: string }> = {
  explainer: { label: 'Explainer', color: 'var(--haven-lavender)' },
  tip: { label: 'Quick Tip', color: 'var(--haven-sage)' },
  guide: { label: 'Guide', color: 'var(--haven-sky)' },
};

export function DiscoverContent() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const active = categories.find((c) => c.id === activeCategory);

  return (
    <div className="space-y-12">
      {/* Category cards — Instagram Stories style */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" /> Browse by topic
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              className="relative overflow-hidden p-5 rounded-2xl text-left transition-all"
              style={{
                background: activeCategory === cat.id ? cat.light : 'var(--card)',
                border: `1px solid ${activeCategory === cat.id ? cat.color + '50' : 'var(--border)'}`,
                boxShadow: 'var(--haven-card-shadow)',
              }}
            >
              <div className="text-3xl mb-3">{cat.emoji}</div>
              <div className="font-semibold text-sm text-foreground leading-snug">{cat.title}</div>
              <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{cat.teaser}</div>
              <div
                className="mt-3 text-xs font-semibold flex items-center gap-1"
                style={{ color: cat.color }}
              >
                {cat.articles.length} reads <ChevronRight className="w-3 h-3" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Expanded articles panel */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              className="p-6 rounded-3xl"
              style={{ background: active.light, border: `1px solid ${active.color}30` }}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-2xl">{active.emoji}</span>
                <h3 className="text-lg font-bold text-foreground">{active.title}</h3>
              </div>
              <div className="space-y-3">
                {active.articles.map((article, i) => {
                  const t = typeStyles[article.type];
                  return (
                    <motion.div
                      key={article.title}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="group flex items-center gap-4 p-4 rounded-2xl bg-card/80 hover:bg-card cursor-pointer transition-all hover:shadow-sm"
                      style={{ border: '1px solid var(--border)' }}
                    >
                      <div className="flex-1">
                        <div className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                          {article.title}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{article.readTime} read</span>
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: `${active.color}20`, color: active.color }}
                          >
                            {t.label}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured 5-min reads */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" /> Featured 5-minute reads
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'The preventative mindset: mental wellness as maintenance, not emergency', emoji: '🛡️', color: 'var(--haven-lavender)', light: 'var(--haven-lavender-light)', mins: '5' },
            { title: 'Recognizing early burnout before it becomes a crisis', emoji: '🚨', color: 'var(--haven-rose)', light: 'var(--haven-rose-light)', mins: '4' },
            { title: 'How to actually talk to your doctor about mental health', emoji: '🩺', color: 'var(--haven-sage)', light: 'var(--haven-sage-light)', mins: '5' },
            { title: 'Destigmatizing therapy: what your first session is actually like', emoji: '💬', color: 'var(--haven-sky)', light: 'var(--haven-sky-light)', mins: '6' },
          ].map((article, i) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className="group flex items-start gap-4 p-5 rounded-2xl cursor-pointer transition-all"
              style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--haven-card-shadow)' }}
            >
              <span className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: article.light }}>
                {article.emoji}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                  {article.title}
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <Clock className="w-3 h-3" style={{ color: article.color }} />
                  <span className="text-xs" style={{ color: article.color }}>{article.mins} min read</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Partnerships */}
      <div
        className="p-8 rounded-3xl"
        style={{ background: 'linear-gradient(135deg, var(--haven-lavender-light) 0%, var(--haven-sage-light) 100%)', border: '1px solid var(--haven-lavender)20' }}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: 'white', boxShadow: 'var(--haven-card-shadow)' }}>
            <Building2 className="w-6 h-6" style={{ color: 'var(--haven-lavender)' }} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-foreground mb-1">Employer & School Partnerships</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Bring HAVEN to your organization. Group wellness programs, proactive check-in tools, and curated local resource directories — designed for teams and institutions.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Group Assessments', 'Wellness Dashboards', 'Local Resource Curation', 'Anonymous Analytics'].map((feat) => (
                <span key={feat} className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/80 text-foreground">
                  ✓ {feat}
                </span>
              ))}
            </div>
            <button
              className="mt-5 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)' }}
            >
              <Users className="w-4 h-4" /> Learn about partnerships
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
