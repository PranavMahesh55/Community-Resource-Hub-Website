import { Compass, Heart, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

const links = {
  platform: [
    { name: 'Start Assessment', href: '/guide' },
    { name: 'Resource Dashboard', href: '/resources' },
    { name: 'Wellness Calendar', href: '/events' },
    { name: 'Discover', href: '/discover' },
  ],
  community: [
    { name: 'Community Board', href: '/submit' },
    { name: 'Peer Stories', href: '/submit#stories' },
    { name: 'Submit a Resource', href: '/submit#form' },
  ],
  crisis: [
    { name: '988 Crisis Line', href: 'tel:988' },
    { name: 'Crisis Text Line — Text HOME to 741741', href: 'sms:741741' },
    { name: '211 Helpline', href: 'tel:211' },
  ],
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60">
      {/* Gradient backdrop */}
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{ background: 'radial-gradient(ellipse at 10% 100%, var(--haven-lavender-light) 0%, transparent 60%), radial-gradient(ellipse at 90% 80%, var(--haven-sage-light) 0%, transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-rose) 100%)' }}
              >
                <Compass className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="text-sm font-bold tracking-[0.22em] text-foreground">HAVEN</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Your proactive mental wellness GPS — helping you find support before things become critical.
              Preventative care, beautifully designed for real life.
            </p>
            <div className="mt-6 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-haven-rose fill-haven-rose" />
              <span>for your wellbeing</span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 tracking-wide">Platform</h4>
            <ul className="space-y-2.5">
              {links.platform.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                    {l.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 tracking-wide">Community</h4>
            <ul className="space-y-2.5">
              {links.community.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                    {l.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Crisis */}
          <div>
            <h4 className="text-sm font-semibold text-haven-rose mb-4 tracking-wide">In Crisis?</h4>
            <ul className="space-y-2.5">
              {links.crisis.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-sm text-muted-foreground hover:text-haven-rose transition-colors leading-snug">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              If you're in immediate danger, call <strong className="text-foreground">911</strong>.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© 2026 HAVEN. Mental wellness, redefined.</p>
          <p>Not a crisis service. For emergencies, call 911 or 988.</p>
        </div>
      </div>
    </footer>
  );
}
