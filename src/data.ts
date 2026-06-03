// AI System definitions
export interface AISystem {
  name: string;
  model: string;
  color: string;
  categories: string[];
  description: string;
  tags?: string[];
}

export const aiSystems: AISystem[] = [
  { name: 'ChatGPT', model: 'GPT-5.5', color: '#3B82F6', categories: ['general', 'research', 'coding', 'writing', 'reasoning', 'multimodal', 'productivity', 'enterprise'], description: 'Most versatile AI. Handles reasoning, coding, writing, analysis, images, voice, and tool use at frontier level.', tags: ['Codex', 'Deep Research', 'DALL-E 3', 'Sora', '60+ connectors'] },
  { name: 'Claude', model: 'Opus 4.8', color: '#8B5CF6', categories: ['general', 'coding', 'writing', 'reasoning', 'enterprise'], description: 'Exceptional nuanced instruction following, long-form content, and thoughtful analysis. Hybrid reasoning architecture.', tags: ['Claude Code', '1M context', 'Extended Thinking'] },
  { name: 'Gemini', model: '2.5 Pro', color: '#10B981', categories: ['general', 'multimodal', 'enterprise'], description: 'Natively multimodal from ground up. Processes text, image, audio, video. Massive 1M token context.', tags: ['Native multimodal', '1M context', 'Video understanding'] },
  { name: 'Grok', model: '4.20', color: '#F59E0B', categories: ['general', 'research'], description: 'Real-time X data integration, strong reasoning, less filtered than competitors. Arena Elo ~1,491.', tags: ['X integration', 'Real-time', 'DeepSearch'] },
  { name: 'Kimi', model: 'K2.5', color: '#EF4444', categories: ['general', 'research', 'coding', 'reasoning', 'productivity', 'opensource'], description: 'Four operating modes (Instant, Thinking, Agent, Agent Swarm). 100 parallel agents. Best value proposition.', tags: ['Agent Swarm', 'Vision-to-code', '100 agents'] },
  { name: 'DeepSeek', model: 'R1/V3', color: '#06B6D4', categories: ['coding', 'reasoning', 'opensource'], description: 'MIT License, full weights, 1.5B-70B distilled variants. Frontier-quality output. 100% free web UI.', tags: ['MIT License', 'Free', 'Local deployable'] },
  { name: 'Perplexity', model: 'Pro', color: '#06B6D4', categories: ['research', 'enterprise'], description: 'Built as an answer engine, not a chatbot. Every response includes inline citations. Model Council cross-verifies 3 frontier models.', tags: ['Cited answers', 'Model Council', 'Unlimited research'] },
  { name: 'Mistral', model: 'Large 3', color: '#EC4899', categories: ['general', 'writing'], description: 'European-built generalist with native multilingual reasoning. Fastest response speeds at 1,100 tok/sec.', tags: ['Multilingual', 'EU sovereignty', '1,100 tok/sec'] },
  { name: 'Copilot', model: 'M365', color: '#3B82F6', categories: ['productivity', 'enterprise'], description: 'Deep M365 integration. $3.70 return per $1 invested. 15M paid seats.', tags: ['M365 integration', '116% ROI', 'Office suite'] },
  { name: 'Qwen', model: '3.6', color: '#6366F1', categories: ['coding', 'opensource'], description: 'Strong coding performance. AIME: 92.7%. Coder variants available. Open-source friendly.', tags: ['AIME 92.7%', 'Coder variants', 'Open'] },
  { name: 'Meta AI', model: 'Llama 4', color: '#3B82F6', categories: ['multimodal', 'opensource'], description: 'Llama 4: text + image + video. Scout variant: 10M token contexts. Open weights.', tags: ['10M context', 'Scout/Maverick', 'Open'] },
  { name: 'Character.AI', model: '-', color: '#F59E0B', categories: ['social'], description: '20M MAU, 10M+ characters, 17-min avg sessions. Deepest roleplay ecosystem.', tags: ['10M+ characters', 'Roleplay', 'Voice chat'] },
  { name: 'Replika', model: 'Pro', color: '#EC4899', categories: ['social'], description: '3D avatar, mood tracking, guided breathing, journaling. Best-in-class memory.', tags: ['3D avatar', 'Mood tracking', 'Memory'] },
];

// Categories
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  systems: string[]; // system names
}

export const categories: Category[] = [
  { id: 'general', name: 'General Assistants', icon: 'Globe', color: '#3B82F6', bgColor: '#EFF6FF', systems: ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'Kimi', 'Mistral'] },
  { id: 'research', name: 'Research AI', icon: 'Search', color: '#06B6D4', bgColor: '#ECFEFF', systems: ['Perplexity', 'Grok', 'ChatGPT', 'Kimi'] },
  { id: 'coding', name: 'Coding AI', icon: 'Code', color: '#8B5CF6', bgColor: '#F5F3FF', systems: ['Claude', 'ChatGPT', 'Kimi', 'DeepSeek', 'Qwen'] },
  { id: 'writing', name: 'Writing AI', icon: 'PenTool', color: '#EC4899', bgColor: '#FDF2F8', systems: ['Claude', 'ChatGPT', 'Mistral'] },
  { id: 'reasoning', name: 'Reasoning AI', icon: 'Brain', color: '#6366F1', bgColor: '#EEF2FF', systems: ['ChatGPT', 'DeepSeek', 'Claude'] },
  { id: 'multimodal', name: 'Multimodal AI', icon: 'Image', color: '#8B5CF6', bgColor: '#F5F3FF', systems: ['Gemini', 'ChatGPT', 'Meta AI'] },
  { id: 'productivity', name: 'Productivity AI', icon: 'Briefcase', color: '#3B82F6', bgColor: '#EFF6FF', systems: ['Copilot', 'ChatGPT', 'Kimi'] },
  { id: 'social', name: 'Social/Companion AI', icon: 'Heart', color: '#EF4444', bgColor: '#FEF2F2', systems: ['Character.AI', 'Replika'] },
  { id: 'opensource', name: 'Open-Source AI', icon: 'GitBranch', color: '#10B981', bgColor: '#ECFDF5', systems: ['DeepSeek', 'Meta AI', 'Kimi'] },
  { id: 'enterprise', name: 'Enterprise AI', icon: 'Building2', color: '#64748B', bgColor: '#F8FAFC', systems: ['Copilot', 'ChatGPT', 'Perplexity'] },
];

// Capability Matrix
export type Rating = 'Excellent' | 'Good' | 'Limited' | 'Weak';

export interface CapabilityRow {
  capability: string;
  ratings: Record<string, Rating>;
}

export const capabilitySystems = ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'Kimi', 'DeepSeek', 'Perplexity', 'Mistral', 'Copilot', 'Qwen', 'Meta AI', 'Char.AI', 'Replika'];

export const capabilityMatrix: CapabilityRow[] = [
  { capability: 'General Knowledge', ratings: { ChatGPT: 'Excellent', Claude: 'Excellent', Gemini: 'Excellent', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Good', Perplexity: 'Good', Mistral: 'Good', Copilot: 'Good', Qwen: 'Good', 'Meta AI': 'Good', 'Char.AI': 'Limited', Replika: 'Limited' } },
  { capability: 'Research', ratings: { ChatGPT: 'Good', Claude: 'Good', Gemini: 'Good', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Excellent', Mistral: 'Limited', Copilot: 'Limited', Qwen: 'Limited', 'Meta AI': 'Weak', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Citation Quality', ratings: { ChatGPT: 'Good', Claude: 'Limited', Gemini: 'Limited', Grok: 'Limited', Kimi: 'Limited', DeepSeek: 'Weak', Perplexity: 'Excellent', Mistral: 'Weak', Copilot: 'Weak', Qwen: 'Weak', 'Meta AI': 'Weak', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Web Search', ratings: { ChatGPT: 'Good', Claude: 'Limited', Gemini: 'Good', Grok: 'Excellent', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Excellent', Mistral: 'Good', Copilot: 'Good', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Coding', ratings: { ChatGPT: 'Excellent', Claude: 'Excellent', Gemini: 'Good', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Good', Perplexity: 'Limited', Mistral: 'Good', Copilot: 'Limited', Qwen: 'Good', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Mathematics', ratings: { ChatGPT: 'Excellent', Claude: 'Excellent', Gemini: 'Excellent', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Excellent', Perplexity: 'Limited', Mistral: 'Good', Copilot: 'Limited', Qwen: 'Good', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Logical Reasoning', ratings: { ChatGPT: 'Excellent', Claude: 'Excellent', Gemini: 'Excellent', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Excellent', Perplexity: 'Limited', Mistral: 'Good', Copilot: 'Limited', Qwen: 'Good', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Creative Writing', ratings: { ChatGPT: 'Good', Claude: 'Excellent', Gemini: 'Good', Grok: 'Good', Kimi: 'Limited', DeepSeek: 'Limited', Perplexity: 'Limited', Mistral: 'Good', Copilot: 'Limited', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Good', Replika: 'Good' } },
  { capability: 'Long Context', ratings: { ChatGPT: 'Good', Claude: 'Excellent', Gemini: 'Excellent', Grok: 'Limited', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Limited', Mistral: 'Limited', Copilot: 'Good', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Image Understanding', ratings: { ChatGPT: 'Excellent', Claude: 'Good', Gemini: 'Excellent', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Limited', Mistral: 'Good', Copilot: 'Good', Qwen: 'Limited', 'Meta AI': 'Good', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Image Generation', ratings: { ChatGPT: 'Excellent', Claude: 'Weak', Gemini: 'Good', Grok: 'Good', Kimi: 'Limited', DeepSeek: 'Weak', Perplexity: 'Good', Mistral: 'Good', Copilot: 'Limited', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Limited', Replika: 'Weak' } },
  { capability: 'Voice Features', ratings: { ChatGPT: 'Excellent', Claude: 'Limited', Gemini: 'Good', Grok: 'Good', Kimi: 'Limited', DeepSeek: 'Weak', Perplexity: 'Limited', Mistral: 'Limited', Copilot: 'Limited', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Good', Replika: 'Good' } },
  { capability: 'Document Analysis', ratings: { ChatGPT: 'Good', Claude: 'Excellent', Gemini: 'Excellent', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Good', Mistral: 'Good', Copilot: 'Good', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Data Analysis', ratings: { ChatGPT: 'Good', Claude: 'Good', Gemini: 'Good', Grok: 'Limited', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Limited', Mistral: 'Limited', Copilot: 'Good', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Agentic Actions', ratings: { ChatGPT: 'Excellent', Claude: 'Good', Gemini: 'Good', Grok: 'Limited', Kimi: 'Excellent', DeepSeek: 'Limited', Perplexity: 'Limited', Mistral: 'Limited', Copilot: 'Good', Qwen: 'Limited', 'Meta AI': 'Weak', 'Char.AI': 'Weak', Replika: 'Weak' } },
  { capability: 'Memory', ratings: { ChatGPT: 'Good', Claude: 'Good', Gemini: 'Good', Grok: 'Limited', Kimi: 'Limited', DeepSeek: 'Limited', Perplexity: 'Limited', Mistral: 'Limited', Copilot: 'Good', Qwen: 'Weak', 'Meta AI': 'Limited', 'Char.AI': 'Good', Replika: 'Excellent' } },
  { capability: 'Speed', ratings: { ChatGPT: 'Good', Claude: 'Good', Gemini: 'Good', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Good', Perplexity: 'Good', Mistral: 'Excellent', Copilot: 'Good', Qwen: 'Good', 'Meta AI': 'Good', 'Char.AI': 'Good', Replika: 'Limited' } },
  { capability: 'Ease of Use', ratings: { ChatGPT: 'Excellent', Claude: 'Good', Gemini: 'Good', Grok: 'Good', Kimi: 'Good', DeepSeek: 'Good', Perplexity: 'Excellent', Mistral: 'Good', Copilot: 'Excellent', Qwen: 'Good', 'Meta AI': 'Excellent', 'Char.AI': 'Good', Replika: 'Good' } },
  { capability: 'Reliability', ratings: { ChatGPT: 'Good', Claude: 'Excellent', Gemini: 'Good', Grok: 'Limited', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Good', Mistral: 'Good', Copilot: 'Good', Qwen: 'Good', 'Meta AI': 'Good', 'Char.AI': 'Limited', Replika: 'Good' } },
  { capability: 'Hallucination Resistance', ratings: { ChatGPT: 'Excellent', Claude: 'Excellent', Gemini: 'Good', Grok: 'Limited', Kimi: 'Good', DeepSeek: 'Limited', Perplexity: 'Good', Mistral: 'Good', Copilot: 'Good', Qwen: 'Good', 'Meta AI': 'Limited', 'Char.AI': 'Limited', Replika: 'Limited' } },
  { capability: 'Privacy', ratings: { ChatGPT: 'Limited', Claude: 'Good', Gemini: 'Limited', Grok: 'Limited', Kimi: 'Good', DeepSeek: 'Good', Perplexity: 'Good', Mistral: 'Excellent', Copilot: 'Good', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Limited', Replika: 'Limited' } },
  { capability: 'Enterprise Features', ratings: { ChatGPT: 'Excellent', Claude: 'Excellent', Gemini: 'Excellent', Grok: 'Limited', Kimi: 'Limited', DeepSeek: 'Limited', Perplexity: 'Good', Mistral: 'Good', Copilot: 'Excellent', Qwen: 'Limited', 'Meta AI': 'Limited', 'Char.AI': 'Weak', Replika: 'Weak' } },
];

export const ratingColors: Record<Rating, string> = {
  Excellent: '#10B981',
  Good: '#06B6D4',
  Limited: '#F59E0B',
  Weak: '#EF4444',
};

export const ratingBgColors: Record<Rating, string> = {
  Excellent: '#ECFDF5',
  Good: '#ECFEFF',
  Limited: '#FFFBEB',
  Weak: '#FEF2F2',
};

// Competitor Comparisons
export interface Matchup {
  id: number;
  badge: string;
  badgeColor: string;
  systemA: string;
  systemB: string;
  winsA: { title: string; detail: string }[];
  winsB: { title: string; detail: string }[];
  verdict: string;
  compact?: boolean;
}

export const matchups: Matchup[] = [
  {
    id: 1, badge: 'Matchup #1', badgeColor: '#ECFDF5',
    systemA: 'ChatGPT', systemB: 'Claude',
    winsA: [
      { title: 'Higher Arena Elo', detail: '1,561 vs ~1,510' },
      { title: 'Multimodal', detail: 'Better voice, Sora video, DALL-E 3' },
      { title: 'Reasoning', detail: '100% on AIME 2026' },
      { title: 'Value', detail: 'More features at $20/mo' },
    ],
    winsB: [
      { title: 'Coding', detail: '80.9% vs 74.9% SWE-Bench' },
      { title: 'Writing', detail: 'Most natural, nuanced prose' },
      { title: 'Context', detail: '1M tokens vs 256K' },
      { title: 'Privacy', detail: 'Better safety transparency' },
    ],
    verdict: 'ChatGPT for general versatility and multimodal work. Claude for coding, writing, and sensitive analysis. At $20/month each, many power users subscribe to both.',
  },
  {
    id: 2, badge: 'Matchup #2', badgeColor: '#EFF6FF',
    systemA: 'ChatGPT', systemB: 'Gemini',
    winsA: [
      { title: 'Coding', detail: '74.9% vs ~63-74% SWE-Bench' },
      { title: 'UX', detail: 'More polished, larger GPT ecosystem' },
      { title: 'Ecosystem', detail: '60+ app connectors, custom GPTs' },
    ],
    winsB: [
      { title: 'Multimodal', detail: 'Native video/audio processing' },
      { title: 'Context', detail: '1M tokens standard (not beta)' },
      { title: 'Value', detail: 'API 4x cheaper ($1.25 vs $5/MTok)' },
    ],
    verdict: 'ChatGPT for versatility and ecosystem. Gemini for multimodal tasks and cost-effective API access.',
  },
  {
    id: 3, badge: '#3', badgeColor: '#ECFEFF',
    systemA: 'Grok', systemB: 'ChatGPT',
    winsA: [
      { title: 'Real-time X data', detail: 'Live X platform access' },
      { title: 'Less censorship', detail: 'More direct, unfiltered responses' },
      { title: 'Direct news access', detail: 'Immediate breaking news' },
    ],
    winsB: [
      { title: 'Higher benchmarks', detail: 'Better overall scores' },
      { title: 'Better tools', detail: 'Codex, DALL-E, Sora, Voice' },
      { title: 'More reliable', detail: 'Consistent, cheaper output' },
    ],
    verdict: 'Pick Grok for: real-time news, X research. Pick ChatGPT for: everything else.',
    compact: true,
  },
  {
    id: 4, badge: '#4', badgeColor: '#FEF2F2',
    systemA: 'Kimi', systemB: 'DeepSeek',
    winsA: [
      { title: '100-agent Agent Swarm', detail: 'Parallel agent coordination' },
      { title: 'Vision-to-code', detail: 'Screenshot to implementation' },
      { title: 'Office productivity', detail: 'AI Office Bench leader' },
    ],
    winsB: [
      { title: '100% free web UI', detail: 'No cost barrier' },
      { title: 'Best math', detail: '97.3% MATH-500' },
      { title: 'Cheapest API', detail: '$0.14/MTok' },
    ],
    verdict: 'Pick Kimi for: agents, office work. Pick DeepSeek for: budget, math, local deploy.',
    compact: true,
  },
  {
    id: 5, badge: '#5', badgeColor: '#ECFEFF',
    systemA: 'Perplexity', systemB: 'ChatGPT',
    winsA: [
      { title: 'Citations', detail: 'Every answer has inline citations' },
      { title: 'Model Council', detail: '3-model cross-check' },
      { title: 'Unlimited research', detail: '$20/mo vs 10 runs on ChatGPT' },
      { title: 'Enterprise', detail: 'Internal knowledge search' },
    ],
    winsB: [
      { title: 'General versatility', detail: 'Coding, writing, and more' },
      { title: 'Tool ecosystem', detail: 'Codex, Canvas, DALL-E, Sora, Voice' },
      { title: 'Custom GPTs', detail: '60+ app connectors' },
      { title: 'Agent Mode', detail: 'Task automation capabilities' },
    ],
    verdict: 'Perplexity for research. ChatGPT for everything else. They complement each other perfectly.',
  },
];

// Recommendations
export interface Recommendation {
  profile: string;
  winner: string;
  icon: string;
  color: string;
  borderColor: string;
  description: string;
}

export const recommendations: Recommendation[] = [
  { profile: 'Students', winner: 'ChatGPT Plus', icon: 'GraduationCap', color: '#10B981', borderColor: '#34D399', description: 'Deep Research, Canvas, Codex, GPT-5.5 reasoning. Free for US K-12 educators. Perplexity Education ($10/mo) as supplement.' },
  { profile: 'Researchers', winner: 'Perplexity Pro', icon: 'Microscope', color: '#06B6D4', borderColor: '#22D3EE', description: 'Cited answers, Model Council cross-verification, internal knowledge search. ChatGPT Plus complements with Deep Research.' },
  { profile: 'Writers', winner: 'Claude Pro', icon: 'PenNib', color: '#F59E0B', borderColor: '#FBBF24', description: 'Most natural prose, emotional nuance, 1M context for novels. Extended Thinking for plot architecture.' },
  { profile: 'Programmers', winner: 'Claude Pro', icon: 'LaptopCode', color: '#8B5CF6', borderColor: '#A78BFA', description: '80.9% SWE-Bench, Claude Code CLI, 1M context for repos. ChatGPT + Codex as alternative. Kimi for budget.' },
  { profile: 'Entrepreneurs', winner: 'ChatGPT Pro', icon: 'Rocket', color: '#3B82F6', borderColor: '#60A5FA', description: '$100-200/mo for 5-20x usage, GPT-5.5 Pro, 250 Deep Research runs, Codex, DALL-E, Sora — replaces multiple tools.' },
  { profile: 'Business Owners', winner: 'Copilot Ent.', icon: 'Building2', color: '#6366F1', borderColor: '#818CF8', description: '$30/user/mo, M365 integration, 116% ROI (Forrester). 9+ hours saved/user/month. Unmatched for Office shops.' },
  { profile: 'Data Analysts', winner: 'ChatGPT Plus', icon: 'BarChart3', color: '#EF4444', borderColor: '#F87171', description: 'Code Interpreter for CSV/Excel, Python analysis, chart generation. 80% hallucination reduction critical for data integrity.' },
  { profile: 'Scientists', winner: 'Claude + Perplexity', icon: 'FlaskConical', color: '#14B8A6', borderColor: '#2DD4BF', description: 'Claude for careful analysis (84%+ GPQA). Perplexity for cited research access. Safety focus for high-stakes work.' },
  { profile: 'Content Creators', winner: 'ChatGPT Plus', icon: 'Palette', color: '#EC4899', borderColor: '#F472B6', description: 'DALL-E 3 images, Sora video, Voice Mode audio, Canvas editing, GPT-5.5 scripting. Broadest creative toolkit.' },
  { profile: 'Teachers', winner: 'ChatGPT Plus', icon: 'ChalkboardTeacher', color: '#F97316', borderColor: '#FB923C', description: 'Lesson plans, quizzes, feedback, visual aids. Free for US K-12. 80% hallucination reduction for educational reliability.' },
  { profile: 'Language Learning', winner: 'Mistral Le Chat', icon: 'Languages', color: '#8B5CF6', borderColor: '#A78BFA', description: 'Native multilingual reasoning (not translation). French, Spanish, German, Japanese, Arabic. EU data sovereignty.' },
  { profile: 'Personal Productivity', winner: 'ChatGPT Plus', icon: 'CheckSquare', color: '#64748B', borderColor: '#94A3B8', description: 'Agent Mode, Tasks, Projects, custom GPTs, 60+ connectors, voice mode. One subscription replaces multiple tools.' },
  { profile: 'Roleplay', winner: 'Character.AI', icon: 'Theater', color: '#D946EF', borderColor: '#E879F9', description: '10M+ characters, multi-character rooms, voice chat, 17-min avg sessions. Deepest roleplay ecosystem.' },
  { profile: 'Emotional Support', winner: 'Replika Pro', icon: 'Heart', color: '#EF4444', borderColor: '#F87171', description: '3D avatar, mood tracking, guided breathing, journaling. Best-in-class memory. Not a therapy replacement.' },
];

// Scoring
export interface ScoringDimension {
  name: string;
  weight: number;
  color: string;
}

export const scoringDimensions: ScoringDimension[] = [
  { name: 'Intelligence', weight: 15, color: '#3B82F6' },
  { name: 'Coding', weight: 12, color: '#8B5CF6' },
  { name: 'Reasoning', weight: 12, color: '#06B6D4' },
  { name: 'Research', weight: 10, color: '#10B981' },
  { name: 'Accuracy', weight: 10, color: '#14B8A6' },
  { name: 'Creativity', weight: 8, color: '#F59E0B' },
  { name: 'Context', weight: 8, color: '#EF4444' },
  { name: 'Tools', weight: 8, color: '#6366F1' },
  { name: 'Multimodal', weight: 7, color: '#EC4899' },
  { name: 'UX', weight: 5, color: '#64748B' },
  { name: 'Value', weight: 5, color: '#06B6D4' },
];

export interface ScoringRow {
  system: string;
  model: string;
  scores: number[]; // in same order as scoringDimensions
  total: number;
  tier: 'S' | 'A' | 'B' | 'C' | 'D';
}

export const scoringData: ScoringRow[] = [
  { system: 'ChatGPT', model: 'GPT-5.5', scores: [95, 95, 95, 80, 95, 90, 80, 100, 100, 90, 70], total: 94.2, tier: 'S' },
  { system: 'Claude', model: 'Opus 4.8', scores: [90, 100, 95, 70, 90, 100, 100, 80, 70, 80, 75], total: 92.4, tier: 'S' },
  { system: 'Gemini', model: '2.5 Pro', scores: [90, 80, 85, 70, 80, 80, 100, 80, 100, 80, 100], total: 89.7, tier: 'S' },
  { system: 'Kimi', model: 'K2.5', scores: [80, 80, 80, 80, 75, 60, 80, 100, 80, 80, 100], total: 85.5, tier: 'A' },
  { system: 'Grok', model: '4.20', scores: [80, 80, 80, 70, 65, 80, 60, 40, 80, 80, 60], total: 81.7, tier: 'A' },
  { system: 'Mistral', model: 'Large 3', scores: [70, 70, 70, 50, 75, 70, 40, 40, 80, 80, 90], total: 72.9, tier: 'B' },
  { system: 'DeepSeek', model: 'R1/V3', scores: [80, 80, 95, 50, 65, 50, 60, 40, 50, 70, 100], total: 72.5, tier: 'B' },
  { system: 'Perplexity', model: 'Pro', scores: [70, 40, 60, 100, 80, 50, 60, 50, 50, 90, 80], total: 71.3, tier: 'B' },
  { system: 'Qwen', model: '3.6', scores: [70, 70, 75, 50, 70, 50, 60, 40, 50, 70, 100], total: 67.1, tier: 'B' },
  { system: 'Copilot', model: 'M365', scores: [60, 40, 50, 50, 70, 50, 70, 80, 70, 90, 80], total: 65.2, tier: 'B' },
  { system: 'Meta AI', model: 'Llama 4', scores: [60, 40, 50, 20, 60, 50, 60, 20, 80, 90, 100], total: 54.5, tier: 'B' },
  { system: 'Character.AI', model: '-', scores: [40, 10, 20, 10, 40, 80, 30, 10, 30, 80, 80], total: 41.3, tier: 'C' },
  { system: 'Replika', model: 'Pro', scores: [30, 10, 10, 10, 40, 70, 30, 10, 30, 60, 70], total: 37.3, tier: 'D' },
];

export const tierColors: Record<string, { bg: string; text: string; light: string }> = {
  S: { bg: '#10B981', text: '#FFFFFF', light: '#ECFDF5' },
  A: { bg: '#06B6D4', text: '#FFFFFF', light: '#ECFEFF' },
  B: { bg: '#8B5CF6', text: '#FFFFFF', light: '#F5F3FF' },
  C: { bg: '#F59E0B', text: '#FFFFFF', light: '#FFFBEB' },
  D: { bg: '#EF4444', text: '#FFFFFF', light: '#FEF2F2' },
};

// Decision Framework
export interface Decision {
  priority: string;
  system: string;
  price: string;
  icon: string;
  color: string;
  bgColor: string;
  rationale: string;
}

export const decisions: Decision[] = [
  { priority: 'general versatility', system: 'ChatGPT Plus', price: '$20/mo', icon: 'Globe', color: '#10B981', bgColor: '#ECFDF5', rationale: 'The safest default. Handles more task types competently than any competitor.' },
  { priority: 'coding', system: 'Claude Pro', price: '$20/mo', icon: 'Code', color: '#8B5CF6', bgColor: '#F5F3FF', rationale: 'For autonomous dev. Or ChatGPT + Codex for AI-assisted coding. Kimi K2.5 for budget.' },
  { priority: 'research with citations', system: 'Perplexity Pro', price: '$20/mo', icon: 'Search', color: '#06B6D4', bgColor: '#ECFEFF', rationale: 'The only AI built from the ground up for cited research. Every answer includes verifiable sources.' },
  { priority: 'creative writing', system: 'Claude Pro', price: '$20/mo', icon: 'PenTool', color: '#F59E0B', bgColor: '#FFFBEB', rationale: 'Most natural, nuanced prose. Best long-form coherence. Extended Thinking for plot architecture.' },
  { priority: 'multimodal tasks', system: 'Gemini Advanced', price: '$20/mo', icon: 'Image', color: '#8B5CF6', bgColor: '#F5F3FF', rationale: 'Natively multimodal. Best video understanding. 1M context. Most cost-effective multimodal API.' },
  { priority: 'cost efficiency', system: 'DeepSeek', price: 'Free', icon: 'DollarSign', color: '#10B981', bgColor: '#ECFDF5', rationale: 'Web interface is 100% free. API at $0.14/MTok. MIT License. Frontier-quality output.' },
  { priority: 'privacy', system: 'Mistral Le Chat Pro', price: '$15/mo', icon: 'Shield', color: '#EF4444', bgColor: '#FEF2F2', rationale: 'For GDPR compliance. Or self-host Llama 4, Mistral Small 4, or DeepSeek R1 locally.' },
  { priority: 'enterprise deployment', system: 'Microsoft Copilot', price: '$30/user/mo', icon: 'Building2', color: '#3B82F6', bgColor: '#EFF6FF', rationale: 'For M365 orgs. Or Perplexity Enterprise Pro for research-focused teams.' },
  { priority: 'real-time information', system: 'Grok', price: 'X Premium+ $50/mo', icon: 'Zap', color: '#0EA5E9', bgColor: '#F0F9FF', rationale: 'Live X and web data. DeepSearch for comprehensive real-time research. Less filtering.' },
  { priority: 'agentic/autonomous workflows', system: 'Kimi K2.5', price: '$0.60/MTok', icon: 'Bot', color: '#EF4444', bgColor: '#FEF2F2', rationale: 'Agent Swarm coordinates 100 parallel agents. 200-300 tool calls per session. Best BrowseComp score.' },
];

// Final Verdicts
export interface Verdict {
  category: string;
  winner: string;
  score: string;
  icon: string;
  color: string;
  bgGradient: string;
  description: string;
  tags: string[];
  fullWidth?: boolean;
}

export const verdicts: Verdict[] = [
  { category: 'Best Overall AI', winner: 'ChatGPT (GPT-5.5)', score: '94.2/100', icon: 'Crown', color: '#10B981', bgGradient: 'from-emerald-50 to-white', description: 'Wins through unmatched versatility. Leads on Arena Elo (1,561), 100% AIME 2026, 80% less hallucination, most comprehensive tool ecosystem.', tags: ['Codex', 'Deep Research', 'DALL-E 3', 'Sora', '60+ connectors'] },
  { category: 'Best Coding AI', winner: 'Claude (Opus 4.8)', score: '92.4/100', icon: 'LaptopCode', color: '#8B5CF6', bgGradient: 'from-violet-50 to-white', description: 'Dominates with 80.9% SWE-Bench. Claude Code CLI enables autonomous multi-file dev. 1M context swallows entire codebases.', tags: ['Claude Code', '1M context', 'Tool Search'] },
  { category: 'Best Research AI', winner: 'Perplexity Pro', score: 'Spec: 95/100', icon: 'Microscope', color: '#06B6D4', bgGradient: 'from-cyan-50 to-white', description: 'The only AI built as a research engine. Every response includes inline citations. Model Council cross-verifies 3 frontier models simultaneously.', tags: ['Cited answers', 'Model Council', '$20/mo unlimited'] },
  { category: 'Best Writing AI', winner: 'Claude (Opus 4.8)', score: '92.4/100', icon: 'PenNib', color: '#F59E0B', bgGradient: 'from-amber-50 to-white', description: 'Produces the most natural, nuanced prose. Consistently preferred across independent evaluations. 1M context supports novel-length projects.', tags: ['Long-form prose', 'Emotional nuance', 'Extended Thinking'] },
  { category: 'Best Budget AI', winner: 'DeepSeek (R1/V3)', score: 'FREE', icon: 'PiggyBank', color: '#10B981', bgGradient: 'from-green-50 to-white', description: 'Web interface is 100% free. API at $0.14/MTok. MIT License. Frontier-quality output. Tradeoffs: no web browsing, limited multimodal.', tags: ['100% free UI', 'MIT License', 'Local deployable'] },
  { category: 'Best Open-Source AI', winner: 'DeepSeek R1/V3', score: 'MIT License', icon: 'GitBranch', color: '#14B8A6', bgGradient: 'from-teal-50 to-white', description: 'Releases full model weights. Distilled 1.5B-70B variants. R1: 97.3% MATH-500, 79.8% AIME. For regulated industries, self-host Llama 4 or Mistral Small 4.', tags: ['Full weights', '1.5B-70B range', 'Ollama/LM Studio'] },
  { category: 'Most Underrated AI', winner: 'Kimi K2.5 (Moonshot AI)', score: '85.5/100', icon: 'Gem', color: '#EF4444', bgGradient: 'from-red-50 to-white', description: 'Receives less media attention but delivers exceptional capabilities at remarkably low cost. Agent Swarm coordinates 100 parallel agents — a feature no competitor offers. Benchmark suite runs at $0.27 vs Claude\'s $1.14 (76% cheaper). Vision-to-code enables unique UI-to-implementation workflows. Modified MIT license enables commercial deployment without restriction.', tags: ['100-agent Swarm', '76% cheaper', 'Vision-to-code', 'Modified MIT', '$0.60/MTok'], fullWidth: true },
];

// Section navigation
export const navSections = [
  { id: 'executive-summary', label: 'Summary' },
  { id: 'categorization', label: 'Categories' },
  { id: 'capability-matrix', label: 'Matrix' },
  { id: 'competitor-analysis', label: 'Competitors' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'visualizations', label: 'Charts' },
  { id: 'decision-framework', label: 'Decisions' },
  { id: 'final-verdict', label: 'Verdict' },
];

// Search index
export interface SearchItem {
  title: string;
  content: string;
  category: string;
  sectionId: string;
}

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  aiSystems.forEach(s => {
    items.push({ title: s.name, content: `${s.model} - ${s.description}`, category: 'AI System', sectionId: 'categorization' });
  });

  capabilityMatrix.forEach(row => {
    items.push({ title: row.capability, content: `Capability dimension across all AI systems`, category: 'Capability', sectionId: 'capability-matrix' });
  });

  recommendations.forEach(r => {
    items.push({ title: r.profile, content: `Best AI for ${r.profile}: ${r.winner}. ${r.description}`, category: 'Recommendation', sectionId: 'recommendations' });
  });

  scoringData.forEach(s => {
    items.push({ title: `${s.system} (${s.model})`, content: `Total score: ${s.total}/100, Tier: ${s.tier}`, category: 'Score', sectionId: 'scoring' });
  });

  verdicts.forEach(v => {
    items.push({ title: v.category, content: `Winner: ${v.winner} - ${v.description}`, category: 'Verdict', sectionId: 'final-verdict' });
  });

  return items;
}
