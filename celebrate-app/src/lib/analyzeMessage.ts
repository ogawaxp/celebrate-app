/**
 * analyzeMessage.ts
 * Smart client-side message analysis engine for Celebrate.
 * Detects tone and generates a fitting Japanese epithet (二つ名) from the message text.
 */

export type Tone =
  | 'passionate'   // 熱血 — 諦めない、全力、挑戦
  | 'calm'         // 冷静 — 分析、解決、戦略
  | 'grateful'     // 感謝 — ありがとう、支え、おかげ
  | 'creative'     // 創造 — アイデア、デザイン、企画
  | 'unifying'     // 団結 — チーム、絆、仲間
  | 'heroic';      // 英雄 — リーダー、先頭、卓越

export interface MessageAnalysis {
  epithet: string;           // 二つ名 (Japanese) e.g. "不屈の守護神"
  epithetEn: string;         // English sub-label e.g. "Guardian of Resolve"
  tone: Tone;
  toneLabel: string;         // Japanese label e.g. "熱血"
  // Certificate colour theming
  bandGradient: string;      // CSS gradient for orange header band → overrides
  sealFrom: string;          // Radial gradient stop 1
  sealTo: string;            // Radial gradient stop 2
  accentRgb: string;         // "R,G,B" for rgba() usage
  confettiColors: string[];  // Paper confetti palette
}

/* ─── Keyword maps ──────────────────────────────────────────────── */

const PASSIONATE_KW = [
  '諦め', '全力', '挑戦', '困難', '粘り強', '奮闘', '突破', '頑張', '乗り越',
  '熱意', '情熱', '絶対', '勝ち', '戦', '諦めず', '最後まで', '不屈',
];
const CALM_KW = [
  '分析', '解決', '的確', '論理', '計画', '効率', '着実', '判断', '正確',
  'データ', '戦略', '冷静', '整理', 'プロセス', '方針', '体系', '精度',
];
const GRATEFUL_KW = [
  '感謝', 'ありがとう', '助けて', '支えて', '救って', 'おかげ', '感動',
  '嬉しい', '励まし', '力になって', '安心', '頼り', '背中', '温かく',
];
const CREATIVE_KW = [
  '創造', 'アイデア', 'デザイン', '資料', '企画', '提案', '発想', '革新',
  'クリエイティブ', 'ユニーク', '表現', 'ビジョン', 'センス', '独自',
];
const UNIFYING_KW = [
  'チーム', '仲間', '全員', '一緒', '協力', '絆', '団結', 'ムード',
  '盛り上', '輪', 'みんな', '連携', '一丸', '皆', '支え合',
];
const HEROIC_KW = [
  'リーダー', '率いて', '先頭', '先導', '切り開', '革命', '歴史', '功績',
  '卓越', '抜群', '最高', '英雄', '偉業', '尽力', '牽引', '躍進',
];

/* ─── Epithet catalogues ────────────────────────────────────────── */

const EPITHETS: Record<Tone, Array<[string, string]>> = {
  passionate: [
    ['不屈の守護神', 'Guardian of Resolve'],
    ['炎の挑戦者', 'Challenger of Flames'],
    ['鋼の意志を持つ者', 'Bearer of Iron Will'],
    ['限界を超える者', 'Transcender of Limits'],
    ['熱情の騎士', 'Knight of Passion'],
  ],
  calm: [
    ['沈着なる賢者', 'Sage of Composure'],
    ['洞察の達人', 'Master of Insight'],
    ['戦略の設計者', 'Architect of Strategy'],
    ['冷静なる指揮官', 'Commander of Clarity'],
    ['精緻の求道者', 'Seeker of Precision'],
  ],
  grateful: [
    ['慈愛の光', 'Light of Compassion'],
    ['絆の守り人', 'Keeper of Bonds'],
    ['感謝を紡ぐ者', 'Weaver of Gratitude'],
    ['温もりの伝道師', 'Apostle of Warmth'],
    ['恩義の架け橋', 'Bridge of Grace'],
  ],
  creative: [
    ['至高のクリエイター', 'Supreme Creator'],
    ['想像力の魔術師', 'Sorcerer of Imagination'],
    ['革新のアーキテクト', 'Architect of Innovation'],
    ['ビジョンの開拓者', 'Pioneer of Vision'],
    ['美の錬金術師', 'Alchemist of Beauty'],
  ],
  unifying: [
    ['絆の旗手', 'Standard-Bearer of Unity'],
    ['チームの太陽', 'Sun of the Team'],
    ['調和の守護者', 'Guardian of Harmony'],
    ['心を繋ぐ者', 'Connector of Hearts'],
    ['信頼の礎', 'Cornerstone of Trust'],
  ],
  heroic: [
    ['伝説の開拓者', 'Legendary Pioneer'],
    ['無双のリーダー', 'Peerless Leader'],
    ['栄光の先駆者', 'Vanguard of Glory'],
    ['時代を刻む者', 'Engraver of Ages'],
    ['覇道の体現者', 'Embodiment of Mastery'],
  ],
};

/* ─── Colour themes per tone ────────────────────────────────────── */

interface ToneTheme {
  label: string;
  bandGradient: string;
  sealFrom: string;
  sealTo: string;
  accentRgb: string;
  confettiColors: string[];
}

const THEMES: Record<Tone, ToneTheme> = {
  passionate: {
    label: '熱血',
    bandGradient: 'linear-gradient(135deg, #8B1A2A 0%, #C42840 55%, #8B1A2A 100%)',
    sealFrom: '#D44060', sealTo: '#8B1A2A',
    accentRgb: '196,40,64',
    confettiColors: ['#C42840', '#E87090', '#F5C0C8', '#8B1A2A', '#FAD0D0'],
  },
  calm: {
    label: '冷静',
    bandGradient: 'linear-gradient(135deg, #1A3D5C 0%, #2A6080 55%, #1A3D5C 100%)',
    sealFrom: '#3A7A9C', sealTo: '#1A3D5C',
    accentRgb: '42,96,128',
    confettiColors: ['#2A6080', '#5A9AB8', '#B0D8E8', '#1A3D5C', '#D8EEF5'],
  },
  grateful: {
    label: '感謝',
    bandGradient: 'linear-gradient(135deg, #7A4A10 0%, #B87820 55%, #7A4A10 100%)',
    sealFrom: '#D4A040', sealTo: '#7A4A10',
    accentRgb: '184,120,32',
    confettiColors: ['#B87820', '#E8C060', '#F5E0A0', '#7A4A10', '#FFF0C0'],
  },
  creative: {
    label: '創造',
    bandGradient: 'linear-gradient(135deg, #4A1A7A 0%, #7B52AB 55%, #4A1A7A 100%)',
    sealFrom: '#8B60C0', sealTo: '#4A1A7A',
    accentRgb: '123,82,171',
    confettiColors: ['#7B52AB', '#A880D0', '#D8BAF0', '#4A1A7A', '#EDE0FF'],
  },
  unifying: {
    label: '団結',
    bandGradient: 'linear-gradient(135deg, #0F5038 0%, #1E7A5A 55%, #0F5038 100%)',
    sealFrom: '#2A9A72', sealTo: '#0F5038',
    accentRgb: '30,122,90',
    confettiColors: ['#1E7A5A', '#50B890', '#A0DEC0', '#0F5038', '#D0F0E0'],
  },
  heroic: {
    label: '英雄',
    // Keep Hermès orange but deepen it
    bandGradient: 'linear-gradient(135deg, #8C2E08 0%, #C44010 55%, #8C2E08 100%)',
    sealFrom: '#D45A20', sealTo: '#8C2E08',
    accentRgb: '196,64,16',
    confettiColors: ['#C44010', '#E87040', '#F5C0A0', '#C9A84C', '#F5EBC8'],
  },
};

/* ─── Score helper ──────────────────────────────────────────────── */

function score(text: string, keywords: string[]): number {
  let n = 0;
  for (const kw of keywords) {
    if (text.includes(kw)) n++;
  }
  return n;
}

/* ─── Pick epithet (use message length as deterministic seed) ───── */

function pickEpithet(tone: Tone, message: string): [string, string] {
  const list = EPITHETS[tone];
  const idx  = message.length % list.length;
  return list[idx];
}

/* ─── Main export ───────────────────────────────────────────────── */

export function analyzeMessage(message: string): MessageAnalysis {
  const text = message; // keep original casing for Japanese

  const scores: Record<Tone, number> = {
    passionate: score(text, PASSIONATE_KW),
    calm:       score(text, CALM_KW),
    grateful:   score(text, GRATEFUL_KW),
    creative:   score(text, CREATIVE_KW),
    unifying:   score(text, UNIFYING_KW),
    heroic:     score(text, HEROIC_KW),
  };

  // Find winning tone
  let tone: Tone = 'heroic'; // default
  let max = -1;
  for (const [t, s] of Object.entries(scores) as [Tone, number][]) {
    if (s > max) { max = s; tone = t; }
  }
  // Fallback if no keyword triggered: derive from message length
  if (max === 0) {
    const fallbacks: Tone[] = ['grateful', 'heroic', 'calm', 'creative', 'unifying', 'passionate'];
    tone = fallbacks[message.length % fallbacks.length];
  }

  const [epithet, epithetEn] = pickEpithet(tone, message);
  const theme = THEMES[tone];

  return {
    epithet,
    epithetEn,
    tone,
    toneLabel: theme.label,
    bandGradient:   theme.bandGradient,
    sealFrom:       theme.sealFrom,
    sealTo:         theme.sealTo,
    accentRgb:      theme.accentRgb,
    confettiColors: theme.confettiColors,
  };
}
