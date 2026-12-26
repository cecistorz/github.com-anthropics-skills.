import type { Block } from "@hlj/content";

/** Renders the structured block tree. Text is always emitted as React text nodes — never raw HTML. */
export function ArticleBody({ blocks, dropcap }: { blocks: Block[]; dropcap: boolean }) {
  let firstParagraph = true;
  return (
    <div className="article-body">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return <h2 key={i} id={b.id} className="article-body__h2">{b.text}</h2>;
          case "quote":
            return (
              <figure key={i} className="pull-quote">
                <blockquote><p>{b.text}</p></blockquote>
                {b.cite ? <figcaption>{b.cite}</figcaption> : null}
              </figure>
            );
          case "paragraph": {
            const cls = dropcap && firstParagraph ? "dropcap" : undefined;
            firstParagraph = false;
            return <p key={i} className={cls}>{b.text}</p>;
          }
        }
      })}
    </div>
  );
}
