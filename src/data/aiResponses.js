/* ─────────────────────────────────────────────────────────
   AI response map — present-tense, Sonics-are-back framing
   ───────────────────────────────────────────────────────── */

export const AI_RESPONSES = [
  // ── Real-time game interpretation ─────────────────────
  {
    keywords: ['what just happened', 'what happened', 'just happened', 'what was that'],
    reply: "That's a fast-break transition — the Sonics pushed the pace immediately after gaining possession, attacking before Chicago can reset. Classic Sonics tempo.",
    insight: { distance: '~18 ft', speed: '~48 mph', type: 'Transition' },
  },
  {
    keywords: ['why did the crowd', 'crowd react', 'crowd noise', 'why is the crowd'],
    reply: "KeyArena is electric right now — that reaction is from a Sonics turnover-to-score conversion in under three seconds. This crowd feeds off pace.",
    insight: { distance: '~12 ft', speed: '~32 mph', type: 'Fast Break' },
  },
  {
    keywords: ['is this a good game', 'good game', 'exciting', 'is the game good'],
    reply: "Absolutely — this is high-energy, fast-paced Sonics basketball at its best. The kind of game Alex would love. Seattle is controlling the tempo completely.",
    insight: { distance: '~22 ft', speed: '~42 mph', type: 'Open Play' },
  },

  // ── Advanced tracking insights ─────────────────────────
  {
    keywords: ['how fast was that shot', 'speed of that shot', 'shot speed', 'shot velocity'],
    reply: "That shot is tracking at around 40–50 mph off the release. For a mid-range pull-up in transition, that's a strong, confident attempt — typical Sonics pace.",
    insight: { distance: '~19 ft', speed: '~46 mph', type: 'Mid-Range' },
  },
  {
    keywords: ['how far', 'far from the basket', 'how far away', 'distance from'],
    reply: "That's roughly 15–20 feet out — a classic Sonics mid-range zone, just inside the arc on the wing. High-percentage territory for this roster.",
    insight: { distance: '~17 ft', speed: '~38 mph', type: 'Mid-Range' },
  },
  {
    keywords: ['hard shot', 'was that hard', 'difficult shot', 'tough shot'],
    reply: "Contested mid-range with a hand in his face — yes, that's a difficult shot. The Sonics are converting these at a high clip tonight.",
    insight: { distance: '~14 ft', speed: '~44 mph', type: 'Contested' },
  },
  {
    keywords: ['how fast are players', 'player speed', 'players moving', 'how fast do they run'],
    reply: "In open-floor transition, Sonics players are hitting 15–18 mph. That's what makes Seattle so hard to guard — they get there before defenses can recover.",
    insight: { distance: '~28 ft', speed: '~17 mph (player)', type: 'Transition' },
  },
  {
    keywords: ['why did that play happen so quickly', 'so fast', 'happened quickly', 'quick play'],
    reply: "Pure transition — the Sonics attacked the moment they had possession, before Chicago could get back. That's been the identity of this team all season.",
    insight: { distance: '~9 ft', speed: '~51 mph', type: 'Transition' },
  },

  // ── Players ────────────────────────────────────────────
  {
    keywords: ['who is that', 'who is that player', 'who is the player', 'which player'],
    reply: "That's Gary Payton — \"The Glove\" — Seattle's floor general. One of the best defensive point guards in NBA history, and the engine of everything the Sonics run.",
    insight: { distance: '~15 ft', speed: '~44 mph', type: 'Isolation' },
  },
  {
    keywords: ['gary payton', 'payton', 'the glove'],
    reply: "Gary Payton is having a monster game — 18 points, 8 assists, 4 steals so far. His full-court pressure has disrupted Chicago's entire halfcourt set.",
    insight: { distance: '~15 ft', speed: '~44 mph', type: 'Isolation' },
  },
  {
    keywords: ['shawn kemp', 'reign man', 'kemp'],
    reply: "Shawn Kemp is the most explosive big man on the court tonight — 22 points, 11 rebounds. His chemistry with Payton on the alley-oop is something special.",
    insight: { distance: '~4 ft', speed: '~28 mph', type: 'Dunk / Alley-Oop' },
  },

  // ── Team / current season ────────────────────────────
  {
    keywords: ['good team', 'great team', 'best team', 'how is the team', 'are they good'],
    reply: "The Sonics are one of the most exciting teams in the league this season. Up-tempo, pressure defense, elite transition offense — they're built to be appointment viewing.",
    insight: { distance: '~21 ft', speed: '~42 mph', type: 'Open Play' },
  },
  {
    keywords: ['finals', 'championship', 'nba finals', 'title'],
    reply: "Seattle is absolutely a Finals contender this season. The roster depth, the pace, the home crowd — KeyArena is the hardest place to play in the West right now.",
    insight: { distance: '~21 ft', speed: '~42 mph', type: 'Open Play' },
  },
  {
    keywords: ['coach', 'head coach', 'coaching'],
    reply: "The Sonics' system is built around pace and switchability — pressure defense that begins at halfcourt and never lets up. Chicago hasn't been able to find a rhythm all night.",
    insight: null,
  },
  {
    keywords: ['arena', 'keyarena', 'seattle center', 'stadium', 'building'],
    reply: "KeyArena is sold out tonight — 17,000+ fans. It's one of the loudest buildings in the NBA right now, and the Sonics feed off this energy.",
    insight: null,
  },
  {
    keywords: ['color', 'green', 'yellow', 'uniform', 'jersey'],
    reply: "The green-and-gold is back and louder than ever. The Sonics' new uniforms are a nod to the classic look — immediately iconic from the first game of the season.",
    insight: null,
  },
  {
    keywords: ['seattle', 'city', 'pacific northwest', 'northwest', 'back'],
    reply: "Seattle basketball is back — and the city has fully embraced it. KeyArena sellouts every home game, the energy is unlike anything else in the league.",
    insight: null,
  },
  {
    keywords: ['score', 'winning', 'leading', 'scoreline'],
    reply: "Seattle leads 96–88 with 2:14 left in the fourth. The Sonics have controlled this game since the third quarter — Chicago can't match their pace.",
    insight: null,
  },
]

export const PERSONALIZATION_PHRASES = [
  "Based on your preference for high-energy experiences, this Sonics game is exactly your kind of matchup.",
  "Alex — this is the kind of fast-paced, high-intensity game you'd want to see live. Seattle is putting on a show tonight.",
]

export const FIND_TICKETS_TRIGGER = 3 // Show Find Tickets CTA after this many AI messages

export function getAIReply(userText) {
  const lower = userText.toLowerCase()
  for (const item of AI_RESPONSES) {
    if (item.keywords.some((k) => lower.includes(k))) return item
  }
  return {
    reply: "Seattle is locked in tonight. Ask me about a specific play, a player on the court, or how fast that last shot traveled.",
    insight: { distance: '~20 ft', speed: '~43 mph', type: 'Open Play' },
  }
}
