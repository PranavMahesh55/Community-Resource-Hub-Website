import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Compass, Sparkles, CalendarDays, Users, MapPin, Clock, Star } from 'lucide-react';

/* ─── Data ─── */
const howItWorks = [
  {
    step: '01',
    emoji: '🧭',
    title: 'Locate yourself',
    description: 'Take a 2-minute emotional check-in. We identify where you are across 6 wellbeing dimensions — honestly, without clinical jargon.',
    color: 'var(--haven-lavender)',
    light: 'var(--haven-lavender-light)',
    cta: 'Take the assessment',
    href: '/guide',
  },
  {
    step: '02',
    emoji: '🗺️',
    title: 'Find your route',
    description: 'Get matched with local support that fits your schedule, budget, and preferred format. From drop-in therapy to walking groups.',
    color: 'var(--haven-sky)',
    light: 'var(--haven-sky-light)',
    cta: 'Browse resources',
    href: '/resources',
  },
  {
    step: '03',
    emoji: '📅',
    title: 'Stay on course',
    description: 'A personal wellness calendar slots micro-habits into your week. Gentle nudges keep you moving — before things escalate.',
    color: 'var(--haven-sage)',
    light: 'var(--haven-sage-light)',
    cta: 'See the calendar',
    href: '/events',
  },
];

const emotionalCategories = [
  { emoji: '🔥', label: 'Stress & Burnout', color: 'var(--haven-rose)', light: 'var(--haven-rose-light)' },
  { emoji: '🤝', label: 'Social Connection', color: 'var(--haven-sky)', light: 'var(--haven-sky-light)' },
  { emoji: '🌊', label: 'Anxiety', color: 'var(--haven-plum)', light: 'var(--haven-plum-light)' },
  { emoji: '⚡', label: 'Motivation', color: 'var(--haven-amber)', light: 'var(--haven-amber-light)' },
  { emoji: '🌙', label: 'Sleep', color: 'var(--haven-lavender)', light: 'var(--haven-lavender-light)' },
  { emoji: '❤️', label: 'Relationships', color: 'var(--haven-sage)', light: 'var(--haven-sage-light)' },
];

const featuredCards = [
  {
    name: '988 Crisis Lifeline',
    category: 'Crisis Support',
    desc: 'Immediate, confidential emotional support — call or chat 24/7 with trained counselors.',
    format: 'Phone · Text · Chat',
    cost: 'Free',
    emoji: '💙',
    gradient: 'linear-gradient(135deg, #6ba8d4 0%, #7b6fd4 100%)',
    star: true,
  },
  {
    name: 'Mindful Mornings Group',
    category: 'Meditation',
    desc: 'A weekly in-person meditation circle at the community center. Beginner-friendly, guided sessions.',
    format: 'In-person · Weekly',
    cost: 'Free',
    emoji: '🧘',
    gradient: 'linear-gradient(135deg, #5ba68a 0%, #6ba8d4 100%)',
    star: false,
  },
  {
    name: 'Open Door Counseling',
    category: 'Therapy',
    desc: 'Walk-in therapy sessions with licensed counselors. Sliding scale pricing for all income levels.',
    format: 'In-person · Drop-in',
    cost: 'Sliding scale',
    emoji: '🚪',
    gradient: 'linear-gradient(135deg, #a06ab0 0%, #7b6fd4 100%)',
    star: true,
  },
];

const quotes = [
  { text: "The quiz felt like a conversation, not a diagnosis. That matters.", handle: 'Anonymous, 29' },
  { text: "Found a walking group 8 minutes from home. Changed my Sundays completely.", handle: 'Anonymous, 42' },
  { text: "I didn't know there were free therapy options near me. Now I go weekly.", handle: 'Anonymous, 24' },
];

export function Home() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 20% 50%, var(--haven-lavender-light) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, var(--haven-rose-light) 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, var(--haven-sage-light) 0%, transparent 50%)' }} />
        </div>

        {/* Floating orbs */}
        {[
          { size: 320, x: '10%', y: '20%', color: 'var(--haven-lavender)', delay: 0 },
          { size: 240, x: '75%', y: '10%', color: 'var(--haven-rose)', delay: 1.5 },
          { size: 200, x: '60%', y: '70%', color: 'var(--haven-sage)', delay: 0.8 },
          { size: 160, x: '5%', y: '75%', color: 'var(--haven-sky)', delay: 2 },
        ].map((orb, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full -z-10 blur-3xl opacity-25"
            style={{ width: orb.size, height: orb.size, left: orb.x, top: orb.y, background: orb.color }}
            animate={{ scale: [1, 1.15, 1], x: [0, 20, 0], y: [0, -15, 0] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
          />
        ))}

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 py-24">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{ background: 'var(--haven-glass)', backdropFilter: 'blur(12px)', border: '1px solid var(--haven-glass-border)', boxShadow: 'var(--haven-glass-shadow)' }}
          >
            <Compass className="w-4 h-4" style={{ color: 'var(--haven-lavender)' }} />
            <span className="text-foreground">Your Mental Health GPS</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-foreground mb-6 leading-[1.05]"
          >
            Find Your Way
            <br />
            <span style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-rose) 60%, var(--haven-amber) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Back to Yourself
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            HAVEN is a proactive mental wellness platform that figures out where you are emotionally — then routes you to the right local support before things become critical.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <Link
              to="/guide"
              className="group flex items-center gap-2.5 px-7 py-4 rounded-2xl font-semibold text-white text-base transition-all hover:scale-105 active:scale-95 shadow-lg"
              style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)', boxShadow: 'var(--haven-glow)' }}
            >
              <Sparkles className="w-4 h-4" />
              Start My Assessment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/resources"
              className="flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-foreground text-base transition-all hover:scale-105 active:scale-95"
              style={{ background: 'var(--haven-glass)', backdropFilter: 'blur(12px)', border: '1px solid var(--haven-glass-border)', boxShadow: 'var(--haven-glass-shadow)' }}
            >
              <MapPin className="w-4 h-4 text-muted-foreground" />
              Browse Local Resources
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground"
          >
            <div className="flex -space-x-2">
              {['🧑‍💻', '👩‍🦰', '🧑‍🦱', '👩‍🦳', '🧔'].map((emoji, i) => (
                <span key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-sm">{emoji}</span>
              ))}
            </div>
            <span>2,400+ people found support this month</span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-9 rounded-full border-2 border-border/40 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2.5 rounded-full bg-muted-foreground/40" />
          </div>
        </motion.div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-5"
              style={{ background: 'var(--haven-lavender-light)', color: 'var(--haven-lavender)' }}>
              🧭 How HAVEN works
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Proactive, not reactive.
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              We catch things early — like a GPS recalculating before you take a wrong turn.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="relative p-7 rounded-3xl transition-all"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--haven-card-shadow)' }}
              >
                <div className="text-5xl font-black mb-4 opacity-10 select-none absolute top-6 right-6"
                  style={{ color: item.color }}>
                  {item.step}
                </div>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                  style={{ background: item.light }}>
                  {item.emoji}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{item.description}</p>
                <Link to={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group"
                  style={{ color: item.color }}>
                  {item.cta} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EMOTIONAL CATEGORIES ─── */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-40"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, var(--haven-lavender-light) 0%, transparent 60%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              What are you navigating?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              HAVEN assesses 6 core dimensions of your wellbeing — each one shapes the support we surface for you.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {emotionalCategories.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
                whileHover={{ y: -6, scale: 1.05 }}
                className="flex flex-col items-center gap-2 p-5 rounded-2xl text-center cursor-pointer transition-all"
                style={{ background: cat.light, border: `1px solid ${cat.color}25` }}
              >
                <span className="text-3xl">{cat.emoji}</span>
                <span className="text-xs font-semibold leading-snug" style={{ color: cat.color }}>{cat.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link
              to="/guide"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-white transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)' }}
            >
              Start my check-in <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURED RESOURCE CARDS ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4"
                style={{ background: 'var(--haven-sage-light)', color: 'var(--haven-sage)' }}>
                🗺️ Matched Resources
              </span>
              <h2 className="text-4xl font-bold text-foreground">
                Support near you,
                <br />curated for real life.
              </h2>
            </div>
            <Link to="/resources" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
              See all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredCards.map((card, i) => (
              <motion.div
                key={card.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="overflow-hidden rounded-3xl cursor-pointer transition-all"
                style={{ boxShadow: 'var(--haven-card-shadow)' }}
              >
                {/* Card header — Apple Wallet style */}
                <div className="p-6 pb-5 text-white relative overflow-hidden" style={{ background: card.gradient }}>
                  <div className="absolute -right-4 -top-4 text-7xl opacity-20 select-none">{card.emoji}</div>
                  {card.star && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 text-xs font-semibold bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                      <Star className="w-3 h-3 fill-white" /> Featured
                    </div>
                  )}
                  <div className="text-xs font-semibold opacity-80 uppercase tracking-wider mb-2">{card.category}</div>
                  <div className="text-xl font-bold">{card.name}</div>
                </div>
                {/* Card body */}
                <div className="p-5 bg-card border border-t-0 border-border rounded-b-3xl">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{card.desc}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-foreground">
                      <Clock className="w-3 h-3" /> {card.format}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{ background: 'var(--haven-sage-light)', color: 'var(--haven-sage)' }}>
                      {card.cost}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              See all resources <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── PEER QUOTES PREVIEW ─── */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-30"
          style={{ background: 'radial-gradient(ellipse at 30% 60%, var(--haven-rose-light) 0%, transparent 50%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-foreground mb-3">
              People like you found this helpful.
            </h2>
            <p className="text-muted-foreground">Anonymous stories from the HAVEN community.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {quotes.map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--haven-card-shadow)' }}
              >
                <p className="text-foreground font-medium leading-relaxed mb-4">"{q.text}"</p>
                <p className="text-xs text-muted-foreground">{q.handle}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/submit" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              <Users className="w-4 h-4" /> Read more community stories
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 50%, var(--haven-rose) 100%)', boxShadow: 'var(--haven-glow)' }}
          >
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-xl" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/10 blur-xl" />

            <Compass className="w-14 h-14 text-white/80 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start your check-in today.
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              2 minutes. No account needed. A clear picture of where you are — and a personalized map to where you want to be.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/guide"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-primary bg-white transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                <Sparkles className="w-4 h-4" /> Begin Your Assessment
              </Link>
              <Link
                to="/discover"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white bg-white/15 backdrop-blur-sm hover:bg-white/25 transition-all"
              >
                <CalendarDays className="w-4 h-4" /> Explore resources first
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

