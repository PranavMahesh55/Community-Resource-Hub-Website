import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const stories = [
  {
    id: 1,
    quote: "I didn't realize how burnt out I was until the assessment showed me a clear picture. Found a meditation class 10 minutes away — I go every Thursday now.",
    handle: 'Anonymous, 28',
    category: 'Stress & Burnout',
    color: 'var(--haven-rose)',
    colorLight: 'var(--haven-rose-light)',
    emoji: '🔥',
  },
  {
    id: 2,
    quote: "Haven matched me with a free walking group in my neighborhood. It sounds small, but those Sunday walks changed everything about how I feel on Monday mornings.",
    handle: 'Anonymous, 34',
    category: 'Social Connection',
    color: 'var(--haven-sky)',
    colorLight: 'var(--haven-sky-light)',
    emoji: '🤝',
  },
  {
    id: 3,
    quote: "The quiz framed things in a way that didn't feel clinical. It felt like a friend asking. I finally went to a drop-in therapy session after months of putting it off.",
    handle: 'Anonymous, 22',
    category: 'Anxiety',
    color: 'var(--haven-plum)',
    colorLight: 'var(--haven-plum-light)',
    emoji: '🌊',
  },
  {
    id: 4,
    quote: "My calendar nudge said I hadn't done anything social in 11 days. I thought it was wrong — then I counted. It was right. Joined a community board game night that weekend.",
    handle: 'Anonymous, 41',
    category: 'Social Connection',
    color: 'var(--haven-sage)',
    colorLight: 'var(--haven-sage-light)',
    emoji: '🎲',
  },
  {
    id: 5,
    quote: "Sleep issues cascade into everything else. HAVEN showed me resources I never knew existed — including a free sleep hygiene workshop at my local library.",
    handle: 'Anonymous, 31',
    category: 'Sleep',
    color: 'var(--haven-lavender)',
    colorLight: 'var(--haven-lavender-light)',
    emoji: '🌙',
  },
  {
    id: 6,
    quote: "I'm a caretaker for my mom. Finding a support group specifically for caregivers — through Haven — made me feel less invisible.",
    handle: 'Anonymous, 55',
    category: 'Relationships',
    color: 'var(--haven-amber)',
    colorLight: 'var(--haven-amber-light)',
    emoji: '❤️',
  },
];

export function PeerStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i - 1 + stories.length) % stories.length);
  const next = () => setActiveIndex((i) => (i + 1) % stories.length);

  return (
    <section className="py-20 overflow-hidden">
      {/* Background */}
      <div
        className="absolute left-0 right-0 h-full -z-10 opacity-30"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, var(--haven-lavender-light) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-5"
            style={{ background: 'var(--haven-lavender-light)', color: 'var(--haven-lavender)' }}>
            Real People, Real Stories
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            People like you found this helpful
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Anonymous stories from the HAVEN community — because knowing others have been there matters.
          </p>
        </motion.div>

        {/* Featured (large) story */}
        <div className="relative max-w-2xl mx-auto mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 30, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.97 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="rounded-3xl p-8 sm:p-10"
              style={{
                background: 'var(--card)',
                boxShadow: 'var(--haven-card-hover)',
                border: '1px solid var(--border)',
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-6"
                style={{ background: stories[activeIndex].colorLight }}
              >
                {stories[activeIndex].emoji}
              </div>
              <Quote className="w-6 h-6 mb-4" style={{ color: stories[activeIndex].color }} />
              <p className="text-xl sm:text-2xl font-medium text-foreground leading-relaxed mb-6">
                "{stories[activeIndex].quote}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm text-foreground">{stories[activeIndex].handle}</div>
                  <div
                    className="text-xs font-medium mt-0.5"
                    style={{ color: stories[activeIndex].color }}
                  >
                    {stories[activeIndex].category}
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button whileTap={{ scale: 0.9 }} onClick={prev}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
                    <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                  <motion.button whileTap={{ scale: 0.9 }} onClick={next}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-5">
            {stories.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === activeIndex ? 20 : 6,
                  height: 6,
                  background: i === activeIndex ? 'var(--haven-lavender)' : 'var(--border)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Masonry grid (smaller stories) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {stories.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl cursor-pointer transition-all"
              style={{
                background: i === activeIndex ? story.colorLight : 'var(--card)',
                border: `1px solid ${i === activeIndex ? story.color + '40' : 'var(--border)'}`,
                boxShadow: 'var(--haven-card-shadow)',
              }}
              onClick={() => setActiveIndex(i)}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{story.emoji}</span>
                <span className="text-xs font-semibold" style={{ color: story.color }}>{story.category}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                "{story.quote}"
              </p>
              <p className="text-xs text-muted-foreground/60 mt-2">{story.handle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
