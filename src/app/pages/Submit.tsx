import { motion } from 'motion/react';
import { PeerStories } from '../components/PeerStories';
import { useState } from 'react';
import { CheckCircle, Send, Users, MapPin, Globe, Phone, Clock, Tag } from 'lucide-react';
import { toast } from 'sonner';

const resourceCategories = [
  'Mental Health',
  'Basic Needs',
  'Peer Support',
  'Crisis Support',
  'Housing & Utilities',
  'Food Access',
  'Community Events',
  'Other',
];

const communityBoard = [
  { id: 1, type: 'event', title: 'Free Anxiety Workshop', host: 'Community Wellness Center', date: 'This Saturday · 2 PM', emoji: '🧠', color: 'var(--haven-plum)', light: 'var(--haven-plum-light)' },
  { id: 2, type: 'group', title: 'Caregiver Support Circle', host: 'Springfield Family Services', date: 'Thursdays · 6:30 PM', emoji: '🫂', color: 'var(--haven-sky)', light: 'var(--haven-sky-light)' },
  { id: 3, type: 'resource', title: 'New: Free Meal Pantry Opening', host: 'Mutual Aid Network', date: 'Opens March 25', emoji: '🥗', color: 'var(--haven-sage)', light: 'var(--haven-sage-light)' },
  { id: 4, type: 'event', title: 'Nature Walk & Mindfulness Hike', host: 'Springfield Parks', date: 'Sunday · 8 AM', emoji: '🌿', color: 'var(--haven-rose)', light: 'var(--haven-rose-light)' },
  { id: 5, type: 'group', title: 'Young Adults Social Skills Group', host: 'NAMI Springfield', date: 'Mondays · 7 PM', emoji: '✨', color: 'var(--haven-lavender)', light: 'var(--haven-lavender-light)' },
  { id: 6, type: 'resource', title: 'Sliding-Scale Therapy Available', host: 'Open Door Counseling', date: 'Walk-ins welcome', emoji: '💬', color: 'var(--haven-amber)', light: 'var(--haven-amber-light)' },
];

const defaultForm = {
  organizationName: '',
  category: '',
  description: '',
  address: '',
  phone: '',
  email: '',
  website: '',
  hours: '',
  services: '',
  contactName: '',
  contactEmail: '',
};

export function Submit() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(defaultForm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Resource submitted!', { description: 'Thank you for growing the HAVEN community.' });
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm(defaultForm); }, 4000);
  };

  return (
    <div className="min-h-screen py-12 relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 80% 0%, var(--haven-rose-light) 0%, transparent 50%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{ background: 'var(--haven-rose-light)', color: 'var(--haven-rose)' }}>
            <Users className="w-3.5 h-3.5" /> Community Hub
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
            Build HAVEN together.
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Share your story, add a resource, or connect with others navigating similar journeys.
          </p>
        </motion.div>

        {/* Peer Stories */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-16"
        >
          <PeerStories />
        </motion.section>

        {/* Two-column layout: Community Board + Submit Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Community Board */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" /> Local Board
            </h2>
            <div className="space-y-3">
              {communityBoard.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4 p-4 rounded-2xl cursor-pointer transition-all"
                  style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--haven-card-shadow)' }}
                >
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: item.light }}>
                    {item.emoji}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-foreground">{item.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{item.host}</div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Clock className="w-3 h-3" style={{ color: item.color }} />
                      <span className="text-xs font-medium" style={{ color: item.color }}>{item.date}</span>
                    </div>
                  </div>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full capitalize flex-shrink-0"
                    style={{ background: item.light, color: item.color }}
                  >
                    {item.type}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Submit Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} id="form">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Send className="w-5 h-5 text-primary" /> Add a Resource
            </h2>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 rounded-3xl"
                style={{ background: 'var(--haven-sage-light)', border: '1px solid var(--haven-sage)30' }}
              >
                <CheckCircle className="w-14 h-14 mb-4" style={{ color: 'var(--haven-sage)' }} />
                <h3 className="text-xl font-bold text-foreground mb-2">Thank you!</h3>
                <p className="text-muted-foreground">We'll review and verify your resource before adding it to the directory.</p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 rounded-3xl space-y-4"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--haven-card-shadow)' }}
              >
                {[
                  { name: 'organizationName', label: 'Organization Name', icon: Tag, placeholder: 'e.g. Springfield Wellness Center', required: true },
                  { name: 'address', label: 'Address / Location', icon: MapPin, placeholder: 'Full address or "Online"', required: false },
                  { name: 'phone', label: 'Phone', icon: Phone, placeholder: '(555) 000-0000', required: false },
                  { name: 'website', label: 'Website', icon: Globe, placeholder: 'www.example.org', required: false },
                  { name: 'hours', label: 'Hours', icon: Clock, placeholder: 'e.g. Mon–Fri 9 AM–5 PM', required: false },
                  { name: 'contactEmail', label: 'Your Email (not published)', icon: null, placeholder: 'for follow-up only', required: true },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      {field.label} {field.required && <span className="text-destructive">*</span>}
                    </label>
                    <input
                      type={field.name.includes('mail') ? 'email' : 'text'}
                      name={field.name}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Category <span className="text-destructive">*</span></label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  >
                    <option value="">Select a category...</option>
                    {resourceCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="What does this resource offer? Who does it serve?"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, var(--haven-lavender) 0%, var(--haven-plum) 100%)' }}
                >
                  <Send className="w-4 h-4" /> Submit Resource
                </motion.button>
                <p className="text-xs text-center text-muted-foreground">Resources are reviewed before appearing in the directory.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

