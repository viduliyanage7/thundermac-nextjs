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

    // The page already has its own H1 (the product name), so demote any in the content.
    return draftToHtml(raw).replace(/<(\/?)h1\b/g, '<$1h2');
  } catch {
    return '';
  }
}

/** Plain text from Draft.js raw content, HTML or a plain string. Empty when nothing usable. */
export function draftToPlainText(content: unknown): string {
  if (!content) return '';

  let text = typeof content === 'string' ? content : '';
  try {
    const raw: DraftRawContent =
      typeof content === 'string' ? JSON.parse(content) : (content as DraftRawContent);
    text = Array.isArray(raw?.blocks)
      ? raw.blocks.map((block) => block?.text ?? '').join(' ')
      : '';
  } catch {
    // Not JSON. Broken editor JSON is unusable; anything else is treated as HTML or plain text.
    if (/^\s*[{[]/.test(text)) return '';
    text = text.replace(/<[^>]*>/g, ' ');
  }

  return text.replace(/\s+/g, ' ').trim();
}

/** Shortens text to at most `max` characters, cutting at a word boundary. */
export function truncateAtWord(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(' ');
  return `${cut.slice(0, space > 0 ? space : max - 1).replace(/[\s,;:.\-–—]+$/, '')}…`;
}
