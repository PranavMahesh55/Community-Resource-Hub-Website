import { ComponentType, useState } from 'react';
import { motion } from 'motion/react';
import { Layers3, Leaf, Recycle, Sparkles, Users } from 'lucide-react';
import aboutImage from '../../assets/about.jpg';

interface AboutCard {
  id: string;
  frontTitle: string;
  frontBlurb: string;
  backBlurb: string;
  icon: ComponentType<{ className?: string }>;
}

const aboutCards: AboutCard[] = [
  {
    id: 'crisis',
    frontTitle: 'Crisis Access',
    frontBlurb: 'Immediate pathways for urgent moments.',
    backBlurb:
      'We center 988, Crisis Text Line, and urgent navigation first so support is clear and fast when someone is in distress.',
    icon: Leaf,
  },
  {
    id: 'peer',
    frontTitle: 'Peer Support',
    frontBlurb: 'Connection with people who understand.',
    backBlurb:
      'We include warmline and NAMI-style support options because being heard by peers can be a critical first step.',
    icon: Layers3,
  },
  {
    id: 'navigation',
    frontTitle: 'Care Navigation',
    frontBlurb: 'Match help to real-world constraints.',
    backBlurb:
      'Resources are organized by urgency, access method, and practical barriers so people can take the next step quickly.',
    icon: Recycle,
  },
  {
    id: 'community',
    frontTitle: 'Community-Powered',
    frontBlurb: 'A living hub that keeps improving.',
    backBlurb:
      'Organizations and residents can submit updates, and we review them so the directory stays accurate, local, and trusted.',
    icon: Users,
  },
];

export function AboutUsSection() {
  const [flippedCards, setFlippedCards] = useState<string[]>([]);

  const toggleCard = (id: string) => {
    setFlippedCards((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-16 bg-[#f2f3f0] border-y border-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            ABOUT US
          </div>
          <h2 className="text-3xl sm:text-4xl mb-2">Who We Are</h2>
          <p className="text-muted-foreground max-w-3xl">
            Explore each card to see how Haven of Hope combines crisis support, care navigation, and community trust.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {aboutCards.map((card) => {
              const isFlipped = flippedCards.includes(card.id);
              const CardIcon = card.icon;

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  className="[perspective:1000px] h-64 text-left"
                  aria-pressed={isFlipped}
                >
                  <div
                    className="relative h-full w-full rounded-xl transition-transform duration-500 [transform-style:preserve-3d]"
                    style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                  >
                    <div
                      className="absolute inset-0 rounded-xl border border-[#e4dfd4] bg-[#f8f4ec] p-6 shadow-sm flex flex-col items-center justify-center text-center pt-14"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 h-16 w-16 rounded-full bg-[#f2eee6] shadow-md border border-[#e4dfd4] flex items-center justify-center">
                        <CardIcon className="w-8 h-8 text-[#5c7a41]" />
                      </div>
                      <h3
                        className="text-4xl mb-2 text-[#5c7a41]"
                        style={{ fontFamily: 'Georgia, Times New Roman, serif', fontStyle: 'italic' }}
                      >
                        {card.frontTitle}
                      </h3>
                      <p className="text-sm text-muted-foreground">{card.frontBlurb}</p>
                    </div>

                    <div
                      className="absolute inset-0 rounded-xl border border-[#315f33] bg-primary text-white p-6 flex flex-col justify-center text-center"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >

                      <p className="text-sm text-white/90 leading-relaxed">{card.backBlurb}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="group rounded-2xl overflow-hidden border border-[#dfd8cc] bg-card shadow-sm">
            <img
              src={aboutImage}
              alt="About Haven of Hope"
              className="w-full h-[560px] object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
