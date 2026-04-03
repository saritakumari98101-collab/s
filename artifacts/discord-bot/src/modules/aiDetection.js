// ─── Model-specific signature phrases ──────────────────────────────────────

const CHATGPT_PHRASES = [
  "i sincerely apologize",
  "i deeply regret",
  "i take full responsibility",
  "i want to assure you",
  "i understand the gravity",
  "moving forward",
  "going forward",
  "going forward i will",
  "i am committed to",
  "i am dedicated to",
  "i would like to appeal",
  "please accept my apology",
  "please accept my sincere",
  "i have learned from this",
  "this has been a learning experience",
  "i acknowledge my mistake",
  "i acknowledge that",
  "i recognize that",
  "my behavior was unacceptable",
  "i understand the impact",
  "i understand the consequences",
  "i want to make it clear",
  "first and foremost",
  "last but not least",
  "in conclusion",
  "to summarize",
  "it is important to note",
  "it is worth noting that",
  "i am truly sorry for",
  "i am writing to appeal",
  "i understand that my actions",
  "i take this matter",
  "i genuinely regret",
  "i hope you understand",
  "i sincerely hope",
  "i am deeply sorry",
  "i will ensure",
  "i promise to",
  "i can assure you",
  "i fully understand",
  "i am aware that",
  "it was wrong of me",
  "i have reflected",
  "i realize now that",
  "this was a mistake on my part",
  "i have come to realize",
  "rest assured",
  "upon reflection",
  "in retrospect",
  "i would like to assure",
  "i want to emphasize",
  "i would appreciate",
];

const CLAUDE_PHRASES = [
  "i'd like to be transparent",
  "to be clear",
  "to be transparent",
  "it's worth noting",
  "i want to be honest",
  "i should mention",
  "what i can tell you",
  "i genuinely believe",
  "i understand why you might",
  "i appreciate your patience",
  "i appreciate the opportunity",
  "i recognize the seriousness",
  "i acknowledge the gravity",
  "upon further reflection",
  "i want to be upfront",
  "i should clarify",
  "i feel it is important",
  "i recognize that this",
  "i understand the frustration",
  "i want to acknowledge",
  "let me be clear",
  "to put it simply",
  "at the end of the day",
  "i believe this situation",
  "i would argue that",
  "it seems to me that",
  "i want to express",
];

const GEMINI_PHRASES = [
  "i want to express my sincere",
  "this is indeed a serious",
  "i fully understand the",
  "i completely understand",
  "i would like to emphasize",
  "please know that",
  "i am truly committed",
  "i want to assure you that",
  "i am deeply committed to",
  "i will absolutely",
  "i genuinely want to",
  "i sincerely want to",
  "i am fully aware",
  "it goes without saying",
  "needless to say",
  "i wholeheartedly",
  "i unreservedly apologize",
  "i feel deeply",
];

// ─── Generic AI transition / structural words ───────────────────────────────

const TRANSITION_WORDS = [
  "furthermore",
  "moreover",
  "additionally",
  "consequently",
  "nevertheless",
  "nonetheless",
  "therefore",
  "thus",
  "hence",
  "accordingly",
  "in addition",
  "as a result",
  "in summary",
  "to summarize",
  "in retrospect",
  "in conclusion",
  "for instance",
  "for example",
  "such as",
  "it is worth noting",
  "it should be noted",
  "it is important",
  "on the other hand",
  "at the same time",
  "having said that",
  "with that said",
  "in light of this",
  "in this regard",
  "to this end",
  "to that end",
  "as previously mentioned",
  "as mentioned above",
];

// ─── Overly formal / academic vocabulary ────────────────────────────────────

const FORMAL_WORDS = [
  "sincerely",
  "humbly",
  "respectfully",
  "hereby",
  "aforementioned",
  "subsequent",
  "unequivocally",
  "wholeheartedly",
  "profoundly",
  "genuinely regret",
  "deeply apologize",
  "fully commit",
  "utmost",
  "paramount",
  "forthwith",
  "heretofore",
  "henceforth",
  "pursuant",
  "notwithstanding",
  "irrespective",
  "endeavour",
  "endeavor",
  "thereof",
  "herein",
  "duly noted",
  "in earnest",
  "in good faith",
  "in all sincerity",
  "at your discretion",
  "at the earliest",
];

// ─── Hedging language patterns (Claude-specific but general AI) ─────────────

const HEDGING_PHRASES = [
  "i believe that",
  "i think that",
  "it seems that",
  "it appears that",
  "it may be",
  "it might be",
  "it could be",
  "perhaps",
  "one might argue",
  "some might say",
  "to some extent",
  "in many ways",
  "in a sense",
  "for the most part",
];

// ─── Markers that are typical of genuine human writing ──────────────────────

const HUMAN_MARKERS = [
  "idk",
  "tbh",
  "ngl",
  "lol",
  "lmao",
  "wtf",
  "omg",
  "bruh",
  "nah",
  "yeah",
  "kinda",
  "gonna",
  "wanna",
  "gotta",
  "lemme",
  "cuz",
  "cus",
  "dunno",
  "imo",
  "smh",
  "ugh",
  "bro",
  "man,",
  "bro,",
  "dude",
  "yea",
  "yep",
  "nope",
  "like i said",
  "i swear",
  "no cap",
  "fr fr",
  "lowkey",
  "highkey",
  "deadass",
  "literally",
  "honestly though",
  "for real",
  "not gonna lie",
  "i mean",
  "you know",
  "to be honest",
];

// ─── The apology sandwich: intro → confession → promise (AI pattern) ────────
const APOLOGY_SANDWICH_INTRO = [
  "i am writing",
  "i am reaching out",
  "i would like to appeal",
  "i am submitting this appeal",
];
const APOLOGY_SANDWICH_BODY = [
  "i take responsibility",
  "i take full responsibility",
  "i acknowledge",
  "i recognize",
  "i admit",
];
const APOLOGY_SANDWICH_CLOSE = [
  "going forward",
  "moving forward",
  "in the future",
  "i promise",
  "i will ensure",
  "i will not",
  "i commit to",
  "i am committed to",
];

// ─── Main detection function ────────────────────────────────────────────────

export async function detectAIContent(transcript) {
  const text = transcript.toLowerCase();
  const original = transcript;
  let score = 0;
  const reasons = [];

  // ── 1. ChatGPT-specific phrases ──────────────────────────────────────────
  let gptCount = 0;
  for (const phrase of CHATGPT_PHRASES) {
    if (text.includes(phrase)) gptCount++;
  }
  if (gptCount >= 4) {
    score += 45;
    reasons.push(`${gptCount} ChatGPT-style phrases detected`);
  } else if (gptCount >= 2) {
    score += 28;
    reasons.push(`${gptCount} ChatGPT-style phrases detected`);
  } else if (gptCount === 1) {
    score += 14;
    reasons.push(`ChatGPT-style phrase detected`);
  }

  // ── 2. Claude-specific phrases ───────────────────────────────────────────
  let claudeCount = 0;
  for (const phrase of CLAUDE_PHRASES) {
    if (text.includes(phrase)) claudeCount++;
  }
  if (claudeCount >= 3) {
    score += 38;
    reasons.push(`${claudeCount} Claude-style phrases detected`);
  } else if (claudeCount >= 1) {
    score += 16;
    reasons.push(`${claudeCount} Claude-style phrases detected`);
  }

  // ── 3. Gemini-specific phrases ───────────────────────────────────────────
  let geminiCount = 0;
  for (const phrase of GEMINI_PHRASES) {
    if (text.includes(phrase)) geminiCount++;
  }
  if (geminiCount >= 3) {
    score += 38;
    reasons.push(`${geminiCount} Gemini-style phrases detected`);
  } else if (geminiCount >= 1) {
    score += 14;
    reasons.push(`${geminiCount} Gemini-style phrases detected`);
  }

  // ── 4. Transition words (all AI models overuse these) ────────────────────
  let transCount = 0;
  for (const t of TRANSITION_WORDS) {
    if (text.includes(t)) transCount++;
  }
  if (transCount >= 5) {
    score += 35;
    reasons.push(`${transCount} formal transition words`);
  } else if (transCount >= 3) {
    score += 22;
    reasons.push(`${transCount} formal transition words`);
  } else if (transCount === 2) {
    score += 12;
    reasons.push(`${transCount} formal transition words`);
  } else if (transCount === 1) {
    score += 5;
  }

  // ── 5. Formal vocabulary ─────────────────────────────────────────────────
  let formalCount = 0;
  for (const fw of FORMAL_WORDS) {
    if (text.includes(fw)) formalCount++;
  }
  if (formalCount >= 4) {
    score += 28;
    reasons.push(`${formalCount} overly formal words`);
  } else if (formalCount >= 2) {
    score += 16;
    reasons.push(`${formalCount} overly formal words`);
  } else if (formalCount === 1) {
    score += 7;
  }

  // ── 6. Hedging language (AI tries to sound neutral/balanced) ─────────────
  let hedgeCount = 0;
  for (const h of HEDGING_PHRASES) {
    if (text.includes(h)) hedgeCount++;
  }
  if (hedgeCount >= 4) {
    score += 20;
    reasons.push(`${hedgeCount} hedging phrases`);
  } else if (hedgeCount >= 2) {
    score += 10;
  }

  // ── 7. The apology sandwich pattern ─────────────────────────────────────
  const hasIntro = APOLOGY_SANDWICH_INTRO.some((p) => text.includes(p));
  const hasBody = APOLOGY_SANDWICH_BODY.some((p) => text.includes(p));
  const hasClose = APOLOGY_SANDWICH_CLOSE.some((p) => text.includes(p));
  if (hasIntro && hasBody && hasClose) {
    score += 22;
    reasons.push("Apology sandwich structure (intro → admit → promise)");
  } else if (hasBody && hasClose) {
    score += 10;
  }

  // ── 8. Numbered list detection (AI loves structured lists) ───────────────
  const numberedListMatches = (original.match(/^\s*\d+\.\s+/gm) || []).length;
  if (numberedListMatches >= 4) {
    score += 25;
    reasons.push(`Numbered list structure (${numberedListMatches} items)`);
  } else if (numberedListMatches >= 2) {
    score += 12;
    reasons.push("Numbered list structure");
  }

  // ── 9. Human casual language ─────────────────────────────────────────────
  let humanCount = 0;
  for (const h of HUMAN_MARKERS) {
    if (text.includes(h)) humanCount++;
  }
  // Human markers reduce the score but are weighted less now —
  // sophisticated AI prompts sometimes include slang deliberately.
  if (humanCount >= 4) {
    score -= 28;
    reasons.push(`Strong casual language (${humanCount} markers)`);
  } else if (humanCount >= 2) {
    score -= 16;
    reasons.push(`Casual language detected`);
  } else if (humanCount === 1) {
    score -= 8;
  }

  // ── 10. Lowercase "i" — genuine human trait ───────────────────────────────
  const hasLowercaseI = /(?:^| )i(?:'m|'ve|'ll|'d| |$)/m.test(original);
  if (hasLowercaseI) score -= 9;

  // ── 11. Sentence length analysis ─────────────────────────────────────────
  const sentences = original
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8);

  if (sentences.length >= 3) {
    const lengths = sentences.map((s) => s.split(/\s+/).length);
    const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    const variance =
      lengths.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / lengths.length;

    // AI: long sentences with very consistent length (low variance)
    if (avg > 22 && variance < 20) {
      score += 28;
      reasons.push("Uniformly long sentences (strong AI pattern)");
    } else if (avg > 18 && variance < 30) {
      score += 16;
      reasons.push("Consistent sentence lengths (AI pattern)");
    } else if (avg > 14 && variance < 40) {
      score += 8;
    }

    // Perfect capitalization — AI always starts sentences with capitals
    const allCapped = sentences.filter(
      (s) => s[0] === s[0].toUpperCase() && /[a-zA-Z]/.test(s[0])
    ).length;
    const capRatio = allCapped / sentences.length;
    if (capRatio > 0.95 && sentences.length >= 5) {
      score += 10;
      reasons.push("Perfect capitalization throughout");
    }
  }

  // ── 12. Paragraph structure ───────────────────────────────────────────────
  const paragraphs = original
    .split(/\n\s*\n/)
    .filter((p) => p.trim().length > 30);
  if (paragraphs.length >= 5) {
    score += 22;
    reasons.push(`${paragraphs.length} structured paragraphs`);
  } else if (paragraphs.length >= 3) {
    score += 12;
    reasons.push(`${paragraphs.length} structured paragraphs`);
  }

  // ── 13. Word count ────────────────────────────────────────────────────────
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  const wordCount = words.length;

  if (wordCount < 20) {
    score -= 28;
    reasons.push("Very short response");
  } else if (wordCount < 50) {
    score -= 14;
  } else if (wordCount > 300) {
    // Very long detailed appeals are more likely AI
    score += 14;
    reasons.push("Unusually long response");
  } else if (wordCount > 180) {
    score += 7;
  }

  // ── 14. Vocabulary richness ───────────────────────────────────────────────
  const uniqueWords = new Set(words.map((w) => w.replace(/[^a-z]/g, "")));
  const typeTokenRatio = uniqueWords.size / Math.max(wordCount, 1);
  if (wordCount > 60 && typeTokenRatio > 0.75) {
    score += 12;
    reasons.push("High vocabulary diversity");
  }

  // ── 15. Informal style signals ────────────────────────────────────────────
  const hasEllipsis = /\.{2,}/.test(original);
  const hasAllLower = /^[a-z]/.test(original.trim());
  const typoLikePatterns = (original.match(/\b[a-z]{2,}[A-Z][a-z]+\b/g) || []).length;
  const hasExclamations = (original.match(/!/g) || []).length;
  const hasInformalContractions = /\b(don't|can't|won't|didn't|isn't|wasn't|shouldn't|couldn't|wouldn't|haven't|hasn't|i'm|i've|i'll|i'd)\b/i.test(original);

  if (hasEllipsis || hasAllLower || typoLikePatterns > 2) {
    score -= 10;
    reasons.push("Human-like informal style");
  }

  // Lots of exclamation points = more likely human (emotional)
  if (hasExclamations >= 3) score -= 8;

  // Contractions are a strong human signal when combined with casual tone
  if (hasInformalContractions && humanCount >= 1) score -= 6;

  // ── 16. Lack of personal specifics ──────────────────────────────────────
  // AI rarely includes specific dates, names, or detailed personal context.
  const hasSpecificDate = /\b(january|february|march|april|may|june|july|august|september|october|november|december|\d{1,2}\/\d{1,2}|\d{4})\b/i.test(original);
  const hasSpecificName = /\b(my (friend|brother|sister|mom|dad|cousin|boyfriend|girlfriend))\b/i.test(original);
  const hasSpecificGame = /\b(round|server|game|match|lobby|team)\b/i.test(original);

  if (!hasSpecificDate && !hasSpecificName && wordCount > 80) {
    score += 8;
    reasons.push("No personal specifics (generic content)");
  }

  // ── 17. Absence of typos in long text ────────────────────────────────────
  // Very rough proxy: no apparent typos in 100+ word text = AI likely
  const obviousTypos = (original.match(/\b\w*[aeiou]{3,}\w*\b|\b\w{1,2}\b(?:\s+\b\w{1,2}\b){3}/g) || []).length;
  // Real check: any actual misspelling-like patterns (doubled consonants etc)
  const hasTypoSignals = /\b\w*(teh|adn|nad|hte|fo|fo )\b/i.test(original);
  if (!hasTypoSignals && wordCount > 100 && humanCount === 0) {
    score += 8;
    reasons.push("Suspiciously clean grammar in long text");
  }

  // ── 18. No emotional language check ─────────────────────────────────────
  const emotionalWords = ["frustrated", "upset", "honestly", "embarrassed", "scared",
    "nervous", "stressed", "confused", "shocked", "surprised", "annoyed", "disappointed",
    "glad", "happy", "sad", "angry", "mad", "worried"];
  const emotionalCount = emotionalWords.filter(w => text.includes(w)).length;
  if (emotionalCount === 0 && wordCount > 80) {
    score += 8;
    reasons.push("No emotional language detected");
  } else if (emotionalCount >= 2) {
    score -= 8;
  }

  // ── Final scoring ─────────────────────────────────────────────────────────
  const threshold = 42;
  const isAI = score >= threshold;
  const confidence = isAI
    ? Math.min(Math.round((score / 90) * 100), 99)
    : Math.max(Math.round(100 - (Math.max(score, 0) / threshold) * 60), 35);

  return {
    isAI,
    confidence,
    reason:
      reasons.length > 0
        ? reasons.join("; ")
        : isAI
        ? "Multiple AI writing patterns detected"
        : "Natural human writing style",
    score,
  };
}
