import { FormEvent, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { AlertTriangle, Bot, MessageSquareHeart, PhoneCall, Send, ShieldAlert } from 'lucide-react';
import { resources } from '../data/resources';
import { getNavigatorRecommendations, NavigatorResult } from '../lib/communityNavigator';

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
}

const PROMPTS = [
  "I can't pay my electric bill this month",
  'My teenager seems really depressed',
  "I lost my job and I'm scared",
  'I feel overwhelmed and need someone to talk to',
];

export function CommunityNavigator() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<NavigatorResult | null>(null);
  const [chat, setChat] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text:
        "Hi, I'm here to help. You don't have to explain everything. Share a little about what's going on and I'll point you to the right resources.",
    },
  ]);

  const recommendedResources = useMemo(() => {
    if (!analysis) return [];

    const ordered = analysis.resourceIds
      .map((id) => resources.find((resource) => resource.id === id))
      .filter((resource): resource is (typeof resources)[number] => Boolean(resource));

    return ordered.slice(0, 3);
  }, [analysis]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const text = query.trim();
    if (!text || loading) return;

    setChat((prev) => [...prev, { role: 'user', text }]);
    setQuery('');
    setLoading(true);

    const result = await getNavigatorRecommendations(text);
    const assistantText = result.followUpQuestion
      ? `${result.assistantMessage} ${result.followUpQuestion}`
      : result.assistantMessage;

    setAnalysis(result);
    setChat((prev) => [...prev, { role: 'assistant', text: assistantText }]);
    setLoading(false);
  };

  const handlePrompt = (prompt: string) => {
    setQuery(prompt);
  };

  const showCrisisUI = analysis?.crisisDetected ?? false;

  return (
    <section
      className={`py-12 ${showCrisisUI ? 'bg-red-50 border-y border-red-200' : 'bg-background'}`}
      aria-live="polite"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border bg-card p-6 sm:p-8 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-3">
                <Bot className="w-4 h-4" />
                AI Community Navigator
              </div>
              <h2 className="mb-2">Find the right help in minutes</h2>
              <p className="text-muted-foreground max-w-2xl">
                Warm, non-judgmental support that understands real-life situations and recommends the best 2-3 resources.
              </p>
            </div>
            {showCrisisUI && (
              <div className="hidden sm:flex items-center gap-2 rounded-lg bg-red-100 text-red-700 px-3 py-2 text-sm font-medium">
                <ShieldAlert className="w-4 h-4" />
                Crisis support prioritized
              </div>
            )}
          </div>

          {showCrisisUI && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-100 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-0.5 text-red-700" />
                <div>
                  <p className="font-semibold text-red-900 mb-1">You deserve immediate support.</p>
                  <p className="text-sm text-red-800 mb-3">
                    If you are in immediate danger, call 911 now. For emotional crisis support, use 988 or text HOME to 741741.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a href="tel:988" className="rounded-md bg-red-700 text-white px-3 py-1.5 text-sm font-medium hover:bg-red-800">
                      Call 988
                    </a>
                    <a href="sms:741741" className="rounded-md bg-white border border-red-300 text-red-900 px-3 py-1.5 text-sm font-medium hover:bg-red-50">
                      Text 741741
                    </a>
                    <a href="tel:911" className="rounded-md bg-white border border-red-300 text-red-900 px-3 py-1.5 text-sm font-medium hover:bg-red-50">
                      Call 911
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-xl border bg-muted/20 p-4 sm:p-5">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold">
                <MessageSquareHeart className="w-4 h-4 text-primary" />
                Conversation
              </h3>

              <div className="space-y-3 mb-4 max-h-[340px] overflow-y-auto pr-1">
                {chat.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`rounded-lg px-3 py-2 text-sm ${
                      message.role === 'assistant'
                        ? 'bg-white border text-foreground'
                        : 'bg-primary text-primary-foreground ml-6'
                    }`}
                  >
                    {message.text}
                  </div>
                ))}
                {loading && (
                  <div className="rounded-lg px-3 py-2 text-sm border bg-white text-muted-foreground">
                    Thinking through your situation...
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Tell me a little about what is going on..."
                />
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  Get Support Options
                </button>
              </form>

              <div className="mt-4">
                <p className="text-xs text-muted-foreground mb-2">Try one of these:</p>
                <div className="flex flex-wrap gap-2">
                  {PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handlePrompt(prompt)}
                      className="text-xs rounded-full border bg-background px-3 py-1 hover:bg-muted"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border bg-muted/20 p-4 sm:p-5">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold">
                <PhoneCall className="w-4 h-4 text-primary" />
                Best Matches
              </h3>

              {recommendedResources.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Share your situation and the navigator will surface the most relevant support options.
                </p>
              ) : (
                <div className="space-y-3">
                  {recommendedResources.map((resource) => (
                    <div key={resource.id} className="rounded-lg border bg-background p-4">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="font-semibold">{resource.name}</div>
                        <span className="text-xs rounded-full bg-secondary px-2 py-0.5">{resource.category}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <a href={`tel:${resource.phone}`} className="rounded-md border px-2.5 py-1 hover:bg-muted">
                          Call {resource.phone}
                        </a>
                        <Link
                          to={`/resources?id=${resource.id}`}
                          className="rounded-md bg-primary text-white px-2.5 py-1 hover:bg-primary/90"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
