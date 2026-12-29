import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|_[^_]+_)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("_") && part.endsWith("_")) {
      return <em key={i} className="text-gold-200">{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyBase: number) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`ul-${keyBase}`}>
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      return;
    }
    if (line.startsWith("## ")) {
      flushList(idx);
      blocks.push(<h2 key={idx}>{renderInline(line.slice(3))}</h2>);
    } else if (line.startsWith("### ")) {
      flushList(idx);
      blocks.push(<h3 key={idx}>{renderInline(line.slice(4))}</h3>);
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2));
    } else if (line.startsWith("> ")) {
      flushList(idx);
      blocks.push(<blockquote key={idx}>{renderInline(line.slice(2))}</blockquote>);
    } else {
      flushList(idx);
      blocks.push(<p key={idx}>{renderInline(line)}</p>);
    }
  });
  flushList(lines.length);

  return <div className="wf-prose">{blocks}</div>;
}
