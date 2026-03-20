import { resources } from '../data/resources';

export type NavigatorUrgency = 'low' | 'medium' | 'high';

export interface NavigatorResult {
  assistantMessage: string;
  resourceIds: string[];
  crisisDetected: boolean;
  urgency: NavigatorUrgency;
  followUpQuestion?: string;
}

const CRISIS_PATTERNS = [
  /suicid/i,
  /kill myself/i,
  /hurt myself/i,
  /self\s*harm/i,
  /i don'?t want to be here anymore/i,
  /no reason to live/i,
  /end it all/i,
  /can'?t go on/i,
  /have no one/i,
  /hopeless/i,
  /panic attack/i,
];

function detectCrisis(text: string): boolean {
  return CRISIS_PATTERNS.some((pattern) => pattern.test(text));
}

function topMatchesFromRule(query: string): string[] {
  const q = query.toLowerCase();

  if (/electric|utility|power bill|light bill|gas bill|heat bill/.test(q)) {
    return ['1', '5', '22'];
  }

  if (
    /(teen|teenager|daughter|son|student).*(depress|sad|withdrawn|self harm|suicid)/.test(q) ||
    /(depress|sad|self harm|suicid).*(teen|teenager|daughter|son|student)/.test(q)
  ) {
    return ['2', '4', '6'];
  }

  if (/lost my job|laid off|unemploy|scared|can't pay|cannot pay/.test(q)) {
    return ['1', '5', '21'];
  }

  if (/text|don't want to call|dont want to call|phone anxiety|too nervous to call/.test(q)) {
    return ['4', '2', '6'];
  }

  return [];
}

function scoreResource(query: string, resource: (typeof resources)[number]): number {
  const q = query.toLowerCase();
  let score = 0;

  const fields = [
    resource.name,
    resource.category,
    resource.description,
    resource.services.join(' '),
    resource.eligibility ?? '',
  ].join(' ').toLowerCase();

  const tokens = q.split(/\s+/).filter((t) => t.length > 2);
  for (const token of tokens) {
    if (fields.includes(token)) score += 1;
  }

  if (/rent|evict|housing|shelter/.test(q) && /housing|rent|shelter|utility/.test(fields)) score += 3;
  if (/food|hungry|meal|pantry/.test(q) && /food|meal|pantry|fridge/.test(fields)) score += 3;
  if (/depress|anxiety|panic|mental|crisis|suicid/.test(q) && /mental|crisis|support|counseling/.test(fields)) score += 3;
  if (/peer|group|family support/.test(q) && /peer|group|family/.test(fields)) score += 2;

  return score;
}

function localFallback(query: string): NavigatorResult {
  const crisisDetected = detectCrisis(query);
  const ruleIds = topMatchesFromRule(query);

  const scored = resources
    .map((resource) => ({ id: resource.id, score: scoreResource(query, resource) }))
    .sort((a, b) => b.score - a.score)
    .map((item) => item.id);

  const merged = [...ruleIds, ...scored].filter((id, index, arr) => arr.indexOf(id) === index).slice(0, 3);

  const urgency: NavigatorUrgency = crisisDetected ? 'high' : ruleIds.length > 0 ? 'medium' : 'low';

  const assistantMessage = crisisDetected
    ? "I'm really glad you reached out. You matter, and you deserve support right now."
    : "Thank you for sharing that. I pulled a few resources that match what you're dealing with.";

  return {
    assistantMessage,
    resourceIds: merged,
    crisisDetected,
    urgency,
    followUpQuestion: crisisDetected
      ? 'Are you in immediate danger right now? If yes, call 911 now.'
      : 'Would you like me to narrow this down to phone-only, text-only, or in-person options?',
  };
}

export async function getNavigatorRecommendations(query: string): Promise<NavigatorResult> {
  const trimmed = query.trim();
  if (!trimmed) return localFallback('help');

  const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined;
  const model = (import.meta.env.VITE_OPENAI_MODEL as string | undefined) || 'gpt-4.1-mini';

  if (!apiKey) {
    return localFallback(trimmed);
  }

  const condensedResources = resources.map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    description: r.description,
    services: r.services,
    hours: r.hours,
  }));

  const schemaInstruction =
    'Return strict JSON with keys: assistantMessage (string), resourceIds (array of 2-3 string ids), crisisDetected (boolean), urgency ("low"|"medium"|"high"), followUpQuestion (string).';

  const system =
    'You are a warm, non-judgmental community navigator for mental health and basic-needs support. Keep tone concise and empathetic. If distress language appears, set crisisDetected true and urgency high.';

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: `${system} ${schemaInstruction}` },
          {
            role: 'user',
            content: JSON.stringify({
              userQuery: trimmed,
              resources: condensedResources,
            }),
          },
        ],
      }),
    });

    if (!response.ok) {
      return localFallback(trimmed);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content || typeof content !== 'string') {
      return localFallback(trimmed);
    }

    const parsed = JSON.parse(content) as Partial<NavigatorResult>;

    const fallback = localFallback(trimmed);
    const ids = Array.isArray(parsed.resourceIds)
      ? parsed.resourceIds.filter((id): id is string => typeof id === 'string').slice(0, 3)
      : fallback.resourceIds;

    return {
      assistantMessage: typeof parsed.assistantMessage === 'string' ? parsed.assistantMessage : fallback.assistantMessage,
      resourceIds: ids.length > 0 ? ids : fallback.resourceIds,
      crisisDetected: typeof parsed.crisisDetected === 'boolean' ? parsed.crisisDetected : fallback.crisisDetected,
      urgency:
        parsed.urgency === 'low' || parsed.urgency === 'medium' || parsed.urgency === 'high'
          ? parsed.urgency
          : fallback.urgency,
      followUpQuestion:
        typeof parsed.followUpQuestion === 'string' ? parsed.followUpQuestion : fallback.followUpQuestion,
    };
  } catch {
    return localFallback(trimmed);
  }
}
