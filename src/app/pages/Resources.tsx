import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { resources } from '../data/resources';
import {
  Search, MapPin, Clock, Star, ExternalLink, Phone, Globe,
  Filter, X,
} from 'lucide-react';

type FilterState = {
  search: string;
  format: '' | 'in-person' | 'online' | 'phone';
  cost: '' | 'free' | 'low-cost' | 'sliding-scale';
  vibe: '' | 'solo' | 'group' | 'professional';
  category: string;
};

const CATEGORY_COLORS: Record<string, { color: string; light: string; gradient: string }> = {
  'Mental Health': { color: 'var(--haven-lavender)', light: 'var(--haven-lavender-light)', gradient: 'linear-gradient(135deg, #7b6fd4 0%, #a06ab0 100%)' },
  'Basic Needs': { color: 'var(--haven-sage)', light: 'var(--haven-sage-light)', gradient: 'linear-gradient(135deg, #5ba68a 0%, #6ba8d4 100%)' },
  'Peer Support': { color: 'var(--haven-sky)', light: 'var(--haven-sky-light)', gradient: 'linear-gradient(135deg, #6ba8d4 0%, #7b6fd4 100%)' },
  'Crisis Support': { color: 'var(--haven-rose)', light: 'var(--haven-rose-light)', gradient: 'linear-gradient(135deg, #e89080 0%, #a06ab0 100%)' },
};

const defaultCat = { color: 'var(--haven-plum)', light: 'var(--haven-plum-light)', gradient: 'linear-gradient(135deg, #a06ab0 0%, #7b6fd4 100%)' };

function getCat(c: string) { return CATEGORY_COLORS[c] ?? defaultCat; }

const FORMAT_LABELS = [
  { value: '', label: 'All Formats' },
  { value: 'in-person', label: '🏢 In-person' },
  { value: 'online', label: '💻 Online' },
  { value: 'phone', label: '📞 Phone' },
];
const COST_LABELS = [
  { value: '', label: 'Any Cost' },
  { value: 'free', label: '🟢 Free' },
  { value: 'low-cost', label: '💛 Low-cost' },
  { value: 'sliding-scale', label: '🔵 Sliding scale' },
];
const VIBE_LABELS = [
  { value: '', label: 'Any Vibe' },
  { value: 'solo', label: '🧘 Solo' },
  { value: 'group', label: '🤝 Group' },
  { value: 'professional', label: '💬 Professional' },
];

export function Resources() {
  const [filters, setFilters] = useState<FilterState>({ search: '', format: '', cost: '', vibe: '', category: '' });
  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(() => ['', ...Array.from(new Set(resources.map((r) => r.category)))], []);

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!r.name.toLowerCase().includes(q) && !r.description.toLowerCase().includes(q)) return false;
      }
      if (filters.category && r.category !== filters.category) return false;
      if (filters.format) {
        const f = (r as { format?: string }).format;
        if (f && f !== filters.format) return false;
      }
      if (filters.cost) {
        const c = (r as { cost?: string }).cost;
        if (c && c !== filters.cost) return false;
      }
      if (filters.vibe) {
        const v = (r as { vibe?: string }).vibe;
        if (v && v !== filters.vibe) return false;
      }
      return true;
    });
  }, [filters]);

  const activeFilterCount = [filters.format, filters.cost, filters.vibe, filters.category].filter(Boolean).length;

  function clearAll() {
    setFilters({ search: '', format: '', cost: '', vibe: '', category: '' });
  }

  return (
    <div className="min-h-screen py-12">
      {/* Gradient bg */}
      <div className="absolute inset-0 -z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 70% 0%, var(--haven-lavender-light) 0%, transparent 40%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{ background: 'var(--haven-lavender-light)', color: 'var(--haven-lavender)' }}>
            🗺️ Smart Matching Dashboard
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
            Find your support.
          </h1>
          <p className="text-muted-foreground text-lg">
            {filtered.length} local resources matched to your needs.
          </p>
        </motion.div>

        {/* Search + Filter bar */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, service, or topic..."
                value={filters.search}
                onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold transition-all"
              style={{
                background: showFilters ? 'var(--haven-lavender)' : 'var(--card)',
                color: showFilters ? 'white' : 'var(--foreground)',
                border: '1px solid var(--border)',
              }}
            >
              <Filter className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-white/30 text-xs font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </motion.button>
          </div>

          {/* Filter pills */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl space-y-4"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              {[
                { label: 'Category', key: 'category' as const, options: categories.map((c) => ({ value: c, label: c || 'All Categories' })) },
                { label: 'Format', key: 'format' as const, options: FORMAT_LABELS },
                { label: 'Cost', key: 'cost' as const, options: COST_LABELS },
                { label: 'Vibe', key: 'vibe' as const, options: VIBE_LABELS },
              ].map((group) => (
                <div key={group.key}>
                  <div className="text-xs font-semibold text-muted-foreground mb-2">{group.label}</div>
                  <div className="flex flex-wrap gap-2">
                    {group.options.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setFilters((f) => ({ ...f, [group.key]: opt.value }))}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
                        style={{
                          background: filters[group.key] === opt.value ? 'var(--haven-lavender)' : 'var(--muted)',
                          color: filters[group.key] === opt.value ? 'white' : 'var(--foreground)',
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {activeFilterCount > 0 && (
                <button onClick={clearAll} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors">
                  <X className="w-3.5 h-3.5" /> Clear all filters
                </button>
              )}
            </motion.div>
          )}

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'category', val: filters.category },
                { key: 'format', val: filters.format },
                { key: 'cost', val: filters.cost },
                { key: 'vibe', val: filters.vibe },
              ].filter((f) => f.val).map((f) => (
                <span
                  key={f.key}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: 'var(--haven-lavender-light)', color: 'var(--haven-lavender)' }}
                >
                  {f.val}
                  <button onClick={() => setFilters((prev) => ({ ...prev, [f.key]: '' }))}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Resource cards grid */}
        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No results found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your filters or search terms.</p>
            <button onClick={clearAll} className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground">Clear filters</button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((resource, i) => {
              const cat = getCat(resource.category);
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.05, 0.4) }}
                  whileHover={{ y: -6 }}
                  className="overflow-hidden rounded-3xl group cursor-pointer transition-all"
                  style={{ boxShadow: 'var(--haven-card-shadow)' }}
                >
                  {/* Apple Wallet header */}
                  <div className="relative p-5 pb-4 text-white overflow-hidden" style={{ background: cat.gradient }}>
                    <div className="absolute -right-3 -top-3 text-6xl opacity-15 select-none">
                      {resource.category === 'Mental Health' ? '🧠' :
                       resource.category === 'Basic Needs' ? '🤲' :
                       resource.category === 'Peer Support' ? '🤝' : '💙'}
                    </div>
                    {resource.isFeatured && (
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs font-semibold">
                        <Star className="w-2.5 h-2.5 fill-white" /> Featured
                      </div>
                    )}
                    <div className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">{resource.category}</div>
                    <div className="text-lg font-bold leading-snug pr-16">{resource.name}</div>
                    <div className="flex items-center gap-1.5 mt-2 text-xs opacity-80">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{resource.address}</span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5 bg-card border-x border-b border-border rounded-b-3xl">
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {resource.description}
                    </p>

                    {/* Meta chips */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {resource.isOpenNow && (
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                          style={{ background: 'var(--haven-sage-light)', color: 'var(--haven-sage)' }}>
                          ● Open now
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-foreground">
                        <Clock className="w-3 h-3" /> {resource.hours}
                      </span>
                    </div>

                    {/* Service chips */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {resource.services.slice(0, 2).map((s) => (
                        <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground truncate max-w-[140px]">
                          {s}
                        </span>
                      ))}
                      {resource.services.length > 2 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground">
                          +{resource.services.length - 2}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2 border-t border-border/50">
                      {resource.phone && (
                        <a href={`tel:${resource.phone}`}
                          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl hover:bg-muted transition-colors"
                          style={{ color: cat.color }}>
                          <Phone className="w-3.5 h-3.5" /> {resource.phone}
                        </a>
                      )}
                      {resource.website && (
                        <a href={`https://${resource.website}`} target="_blank" rel="noopener noreferrer"
                          className="ml-auto flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                          <Globe className="w-3.5 h-3.5" />
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

