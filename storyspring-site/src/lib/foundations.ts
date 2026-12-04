export type FoundationKey = 'character' | 'structure' | 'world' | 'scene' | 'drafting';

export const FOUNDATIONS: Record<FoundationKey, {
  n: string; name: string; question: string; tab: string; fill: string; tint: string;
}> = {
  character: { n: '01', name: 'Character', question: 'Who is this story about, and what do they want badly enough to act?', tab: 'var(--f-character)', fill: 'var(--f-character-fill)', tint: 'var(--coral-soft)' },
  structure: { n: '02', name: 'Structure', question: 'How does the story unfold, turn and land?', tab: 'var(--f-structure)', fill: 'var(--f-structure-fill)', tint: 'var(--sky-soft)' },
  world: { n: '03', name: 'World', question: 'Where does the story live, and what rules does it play by?', tab: 'var(--f-world)', fill: 'var(--f-world-fill)', tint: 'var(--mint-soft)' },
  scene: { n: '04', name: 'Scene', question: 'Does every scene earn its place on the page?', tab: 'var(--f-scene)', fill: 'var(--f-scene-fill)', tint: 'var(--gold-soft)' },
  drafting: { n: '05', name: 'Drafting & Revision', question: 'How do you finish the draft, then make it better?', tab: 'var(--f-drafting)', fill: 'var(--f-drafting-fill)', tint: 'var(--plum-soft)' },
};

export const ORDER: FoundationKey[] = ['character', 'structure', 'world', 'scene', 'drafting'];

export const money = (n: number) => `$${n.toFixed(2)}`;

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const readMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 230));
