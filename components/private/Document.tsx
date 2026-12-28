import { Fragment, type ReactNode } from "react";

/**
 * Renders the small slice of Markdown the private documents use: "## " headings,
 * "- " and "1. " lists, **bold**, *italic*, and paragraphs. Builds React elements,
 * never HTML strings, and shows the wording exactly as written.
 */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^\*.+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

const lines = (text: string) =>
  text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {inline(line)}
    </Fragment>
  ));

const listItems = (block: string, marker: RegExp) =>
  block.split("\n").map((line, i) => <li key={i}>{inline(line.replace(marker, ""))}</li>);

function Block({ text }: { text: string }) {
  if (text.startsWith("## ")) return <h2>{inline(text.slice(3))}</h2>;
  if (text.startsWith("- ")) return <ul>{listItems(text, /^- /)}</ul>;
  if (/^\d+\. /.test(text)) return <ol>{listItems(text, /^\d+\. /)}</ol>;
  if (/^\*[^*].*\*$/.test(text)) return <blockquote>{inline(text.slice(1, -1))}</blockquote>;
  if (/^\*\*[^*]+:\*\*$/.test(text)) return <h3>{text.slice(2, -2)}</h3>;
  return <p>{lines(text)}</p>;
}

export function Document({ title, body }: { title: string; body: string }) {
  return (
    <article className="private-doc">
      <h1>{title}</h1>
      {body.split(/\n{2,}/).map((block, i) => (
        <Block key={i} text={block.trim()} />
      ))}
    </article>
  );
}
