// Context Copilot card packs: pre-authored answers retrieved live.
// Retrieval, not generation: the matcher only ranks cards the user wrote.
export interface AnswerCard {
  id: string;
  title: string;
  triggers: string[];
  /** Full structured response, primary content. User improvises from its flow. */
  full: string;
  bullets: string[];
  /** Do-not-say / guardrail line, shown in red. */
  guardrail: string;
}

export interface CardMatch {
  card: AnswerCard;
  score: number;
  hits: string[];
}

export interface MatchResult {
  ranked: CardMatch[];
  confidence: number;
  /** True when the system should abstain rather than show a guess. */
  low: boolean;
}

const STOP = new Set(
  'the a an and or to of in for on is are you your i me my we it this that what how why when where do does did can could would tell about with at from as be been have has had'.split(' ')
);

export function tokens(s: string): string[] {
  return (s || '')
    .toLowerCase()
    .replace(/[^a-z0-9$+ ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w));
}

export function matchCards(text: string, cards: AnswerCard[]): MatchResult {
  const q = ' ' + (text || '').toLowerCase() + ' ';
  const qt = new Set(tokens(text));
  const scored = cards
    .map((card) => {
      let score = 0;
      const hits: string[] = [];
      for (const trig of card.triggers) {
        if (q.includes(trig.toLowerCase())) {
          score += 6;
          hits.push(trig);
        }
        for (const w of tokens(trig)) if (qt.has(w)) score += 1.5;
      }
      for (const w of tokens(card.title)) if (qt.has(w)) score += 2;
      return { card, score, hits };
    })
    .sort((a, b) => b.score - a.score);
  const top = scored[0];
  const second = scored[1] ?? { score: 0 };
  const confidence = top && top.score > 0 ? Math.round((100 * top.score) / (top.score + second.score + 2)) : 0;
  return { ranked: scored.slice(0, 3), confidence, low: confidence < 55 || !top || top.score < 3 };
}

/** Example pack shipped with the app; users replace with their own. */
export const samplePack: AnswerCard[] = [
  {
    id: 'intro',
    title: 'Tell me about yourself',
    triggers: ['tell me about yourself', 'walk me through your background', 'introduce yourself'],
    full: 'Replace this with your own structured answer. Write it the way you speak: who you are, what you have built, what you are looking for next. Context Copilot surfaces it when the question is heard; you improvise from its flow.',
    bullets: ['Who you are', 'Proof, with numbers you can defend', 'What you want next'],
    guardrail: 'Do not claim numbers you cannot defend under follow-up.',
  },
  {
    id: 'why-us',
    title: 'Why this company, why now',
    triggers: ['why us', 'why now', 'why this company', 'why are you interested'],
    full: 'Replace with your specific reasons: what this company does that others do not, why your experience fits, why now is the right moment.',
    bullets: ['Specific to them', 'Fit with your experience', 'Timing'],
    guardrail: 'Pull toward them, never push away from your current role.',
  },
  {
    id: 'comp',
    title: 'Compensation expectations',
    triggers: ['compensation', 'salary expectations', 'what are you looking for in comp', 'pay range'],
    full: 'Anchor your current level and scope first, signal you expect to be within their band, and defer specifics until leveling is clear.',
    bullets: ['Level + scope anchor', 'Within band expectation', 'Specifics after leveling'],
    guardrail: 'No number and no current comp on a first call.',
  },
];
