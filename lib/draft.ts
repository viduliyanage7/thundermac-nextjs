import draftToHtml from 'draftjs-to-html';

type DraftBlock = {
  text?: string;
};

type DraftRawContent = {
  blocks?: DraftBlock[];
};

/** Converts serialized Draft.js raw content into HTML, returning an empty string when empty or invalid. */
export function draftRawToHtml(content: unknown): string {
  if (!content) return '';

  try {
    const raw: DraftRawContent =
      typeof content === 'string' ? JSON.parse(content) : (content as DraftRawContent);

    const hasText = Array.isArray(raw?.blocks)
      ? raw.blocks.some((block) => typeof block?.text === 'string' && block.text.length > 0)
      : false;

    if (!hasText) return '';

    return draftToHtml(raw);
  } catch {
    return '';
  }
}
