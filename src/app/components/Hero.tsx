import { useEffect, useState } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import image1 from '../../assets/image1.jpg';
import image2 from '../../assets/image2.jpg';
import image3 from '../../assets/image3.webp';
import image4 from '../../assets/image4.jpg';
import image5 from '../../assets/image5.jpg';

export function Hero() {
  const slides = [
    {
      image: image1,
      heading: 'Welcome to Haven of Hope',
      blurb:
        'A mental health resource hub built for real life. Find crisis support, peer connection, therapy options, and community programs-organized clearly, updated regularly, and designed to reduce stress.',
    },
    {
      image: image2,
      heading: "Need Help Right Now? You're Not Alone",
      blurb:
        'Immediate support is always within reach. Call or text 988, use Crisis Text Line, or connect to local crisis care. Fast, confidential, and judgment-free-whenever you need it.',
    },
    {
      image: image3,
      heading: 'Talk to Someone Who Gets It',
      blurb:
        "Explore peer support through NAMI-style groups, warm listening lines, and community circles. Sometimes the first step isn't therapy-it's being heard by people who understand.",
    },
    {
      image: image4,
      heading: 'Find Care That Fits Your Life',
      blurb:
        "Search counseling options by cost, age group, language, and availability. Learn what to expect, what to bring, and how to start-even if you're uninsured or unsure where to begin.",
    },
    {
      image: image5,
      heading: 'Help Haven of Hope Grow',
      blurb:
        'Know a program, therapist directory, support group, or safe space we should add? Submit it in seconds. We review and verify updates so the hub stays accurate and community-powered.',
    },
  ];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative h-[93vh] min-h-[620px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.heading}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            activeSlide === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={slide.image} alt={slide.heading} className="h-full w-full object-cover" />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/45" />

      <button
        type="button"
        onClick={goPrev}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/35 hover:bg-black/55 text-white p-3 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        type="button"
        onClick={goNext}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/35 hover:bg-black/55 text-white p-3 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute inset-0 z-10 flex items-center justify-center px-4">
        <motion.div
          key={slides[activeSlide].heading}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center text-white max-w-4xl"
        >
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4">
            {slides[activeSlide].heading}
          </h1>
          <p className="text-base sm:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            {slides[activeSlide].blurb}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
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
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((slide, index) => (
          <button
            key={`dot-${slide.heading}`}
            type="button"
            onClick={() => setActiveSlide(index)}
            className={`h-2.5 rounded-full transition-all ${
              activeSlide === index ? 'w-8 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
