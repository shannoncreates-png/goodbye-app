export const GOODBYE_QUESTIONS = [
  {
    id: "last_used",
    question: "When did you last actually use this?",
    options: [
      { label: "This week", score: 0, emoji: "🔥" },
      { label: "This year, somewhere", score: 1, emoji: "🌿" },
      { label: "Obama was president", score: 3, emoji: "📅" },
      { label: "I genuinely can't remember", score: 5, emoji: "🌫️" },
    ],
  },
  {
    id: "blank_slate",
    question: "You wake up tomorrow and your house is completely empty. You have to repurchase everything from scratch. Does this make the list?",
    options: [
      { label: "First thing I'd buy", score: 0, emoji: "🏆" },
      { label: "Yeah, eventually", score: 1, emoji: "📝" },
      { label: "Probably not, actually", score: 4, emoji: "🤔" },
      { label: "I'd feel free without it", score: 5, emoji: "🕊️" },
    ],
  },
  {
    id: "ruin",
    question: "If this got ruined today — spilled on, broken, lost — how would you actually feel?",
    options: [
      { label: "Genuinely gutted", score: 0, emoji: "💔" },
      { label: "Annoyed but fine", score: 2, emoji: "😑" },
      { label: "Lowkey relieved", score: 4, emoji: "😮‍💨" },
      { label: "Is it too late to ruin it myself?", score: 5, emoji: "🔨" },
    ],
  },
  {
    id: "walmart",
    question: "If you saw this at Walmart today at its original price, would you buy it?",
    options: [
      { label: "Yes, without hesitation", score: 0, emoji: "🛒" },
      { label: "Maybe if it was on sale", score: 2, emoji: "🏷️" },
      { label: "Probably walk right past it", score: 4, emoji: "🚶" },
      { label: "I'd wonder why I ever did", score: 5, emoji: "😶" },
    ],
  },
  {
    id: "feeling",
    question: "When you look at it, what's your gut feeling?",
    options: [
      { label: "Warm fuzzy joy", score: 0, emoji: "🥰" },
      { label: "Vague obligation", score: 2, emoji: "😶" },
      { label: "Mild guilt", score: 3, emoji: "😬" },
      { label: "Nothing. Literally nothing.", score: 5, emoji: "🪨" },
    ],
  },
  {
    id: "recommend",
    question: "Would you tell a friend to get one of these?",
    options: [
      { label: "Absolutely, it's a must", score: 0, emoji: "📣" },
      { label: "Sure, if they asked", score: 1, emoji: "🤷" },
      { label: "I'd quietly steer them away", score: 3, emoji: "🫤" },
      { label: "I'd warn them off", score: 5, emoji: "🚩" },
    ],
  },
  {
    id: "replace",
    question: "If this vanished tonight, would you replace it?",
    options: [
      { label: "Immediately, yes", score: 0, emoji: "💨" },
      { label: "Maybe eventually", score: 2, emoji: "🤔" },
      { label: "Probably not", score: 4, emoji: "🌀" },
      { label: "Is this a threat? Please do it", score: 5, emoji: "✨" },
    ],
  },
  {
    id: "moved",
    question: "Did you move this to a new home without using it?",
    options: [
      { label: "No, it earns its space", score: 0, emoji: "🏡" },
      { label: "Once, forgivable", score: 1, emoji: "😅" },
      { label: "It's been on a multi-city tour", score: 4, emoji: "🧳" },
      { label: "More stamps than my passport", score: 5, emoji: "✈️" },
    ],
  },
  {
    id: "guest",
    question: "If a guest noticed this and asked about it, how would you feel?",
    options: [
      { label: "Proud — great conversation starter", score: 0, emoji: "😄" },
      { label: "Fine, it's just a thing", score: 1, emoji: "🙂" },
      { label: "Mildly embarrassed it's still here", score: 3, emoji: "😳" },
      { label: "I'd pretend it wasn't mine", score: 5, emoji: "👀" },
    ],
  },
  {
    id: "future_self",
    question: "Can you picture your future self genuinely using this?",
    options: [
      { label: "Yes, vividly", score: 0, emoji: "🔮" },
      { label: "In a parallel universe, maybe", score: 2, emoji: "🌌" },
      { label: "Only if I become someone else", score: 4, emoji: "🦋" },
      { label: "Future me deserves better", score: 5, emoji: "👑" },
    ],
  },
];

export const MAX_SCORE = GOODBYE_QUESTIONS.length * 5;
