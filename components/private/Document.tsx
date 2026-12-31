import { Fragment, type ReactNode } from "react";

/**
 * Renders the small slice of Markdown the private documents use: "## " and "### " headings,
 * "- " and "1. " lists, **bold**, *italic*, [links](https://…), and paragraphs. Builds React elements,
 * never HTML strings, and shows the wording exactly as written.
 */
export function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https:\/\/[^\s)]+\))/).map((part, i) => {
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^\*.+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = /^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/.exec(part);
    if (link) {
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      );
    }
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

export function Block({ text, heading: Heading = "h3" }: { text: string; heading?: "h2" | "h3" }) {
  if (text.startsWith("## ")) return <h2>{inline(text.slice(3))}</h2>;
  if (text.startsWith("### ")) return <h3>{inline(text.slice(4))}</h3>;
  if (text.startsWith("- ")) return <ul>{listItems(text, /^- /)}</ul>;
  if (/^\d+\. /.test(text)) return <ol>{listItems(text, /^\d+\. /)}</ol>;
  if (/^\*[^*].*\*$/.test(text)) return <blockquote>{inline(text.slice(1, -1))}</blockquote>;
  if (/^\*\*[^*]+:\*\*$/.test(text)) {
    // As a page heading it stands on its own, so the colon goes.
    return <Heading>{text.slice(2, Heading === "h2" ? -3 : -2)}</Heading>;
  }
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
