import React from 'react';

interface ChatMarkdownProps {
  content: string;
  onNavigate?: (path: string) => void;
}

function isSafeExternalUrl(url: string): boolean {
  try {
    const trimmed = url.trim();
    if (trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) return true;
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeInternalPath(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.startsWith('/') && !trimmed.startsWith('//');
}

/**
 * Safely parses inline markdown tokens (**bold**, *italic*, `code`, [label](url))
 * into pure React nodes — zero raw HTML injection.
 */
function renderInline(
  text: string,
  onNavigate?: (path: string) => void,
  keyPrefix = 'in'
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches markdown links, bold (**...**), inline code (`...`), or italic (*...*)
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*\n]+)\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-${partIdx++}`;

    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3].trim();
      if (isSafeInternalPath(href) && onNavigate) {
        nodes.push(
          <button
            key={key}
            type="button"
            onClick={() => onNavigate(href)}
            className="font-semibold text-[#293B27] dark:text-[#87E64C] underline decoration-[#87E64C] underline-offset-2 hover:opacity-80 cursor-pointer"
          >
            {label}
          </button>
        );
      } else if (isSafeExternalUrl(href)) {
        nodes.push(
          <a
            key={key}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="font-semibold text-[#293B27] dark:text-[#87E64C] underline decoration-[#87E64C] underline-offset-2 hover:opacity-80"
          >
            {label}
          </a>
        );
      } else {
        nodes.push(<span key={key}>{label}</span>);
      }
    } else if (match[4]) {
      nodes.push(
        <strong key={key} className="font-semibold text-[#182617] dark:text-white">
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      nodes.push(
        <code
          key={key}
          className="px-1.5 py-0.5 rounded bg-[#EFF9E8] dark:bg-[#232D22] text-[#293B27] dark:text-[#A9F078] font-mono text-[11px]"
        >
          {match[5]}
        </code>
      );
    } else if (match[6]) {
      nodes.push(
        <em key={key} className="italic text-[#3A4D38] dark:text-[#C5D6C2]">
          {match[6]}
        </em>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export const ChatMarkdown: React.FC<ChatMarkdownProps> = ({ content, onNavigate }) => {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(
        <hr
          key={`hr-${blockKey++}`}
          className="my-2.5 border-[#E2FAD3] dark:border-[#2E3C2B]"
        />
      );
      i += 1;
      continue;
    }

    // Headings (#, ##, ###, ####)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2].trim();
      const cls =
        level <= 2
          ? 'text-[14px] font-serif font-bold text-[#293B27] dark:text-[#87E64C] mt-3 first:mt-0 mb-1'
          : 'text-[13px] font-semibold text-[#293B27] dark:text-[#C9F4AA] mt-2.5 first:mt-0 mb-0.5';
      blocks.push(
        <div key={`h-${blockKey++}`} className={cls}>
          {renderInline(headingText, onNavigate, `h-${blockKey}`)}
        </div>
      );
      i += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`bq-${blockKey++}`}
          className="pl-3 py-1 my-1.5 border-l-2 border-[#87E64C] text-[#3A4D38] dark:text-[#C4D3C1] text-[12.5px] bg-[#F7FEF0]/70 dark:bg-[#1A2419]/60 rounded-r-lg"
        >
          {renderInline(quoteLines.join(' '), onNavigate, `bq-${blockKey}`)}
        </blockquote>
      );
      continue;
    }

    // Unordered list (-, *, •)
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${blockKey++}`} className="space-y-1.5 pl-4 my-1.5 list-disc marker:text-[#5DA832] dark:marker:text-[#87E64C]">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item, onNavigate, `ul-${blockKey}-${idx}`)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list (1. , 2. )
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${blockKey++}`} className="space-y-1.5 pl-4.5 my-1.5 list-decimal marker:text-[#293B27] dark:marker:text-[#87E64C] marker:font-semibold">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed pl-0.5">
              {renderInline(item, onNavigate, `ol-${blockKey}-${idx}`)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (collect consecutive non-special lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s+|[-*•]\s+|\d+\.\s+|>\s?|(-{3,}|\*{3,}|_{3,})$)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push(
        <p key={`p-${blockKey++}`} className="leading-relaxed my-1.5 first:mt-0 last:mb-0">
          {renderInline(paraLines.join(' '), onNavigate, `p-${blockKey}`)}
        </p>
      );
    }
  }

  return <div className="space-y-1 text-[13px] text-[#1F2D1E] dark:text-[#ECF3EB]">{blocks}</div>;
};
