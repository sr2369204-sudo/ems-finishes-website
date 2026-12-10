import { Fragment, type ElementType } from "react";

/**
 * Splits text into masked words (Arabic-safe: never splits letters, which would break glyph joining).
 * Animate `.word-inner` with GSAP.
 */
export default function SplitWords({
  text,
  as: Tag = "span",
  className = "",
  wordClassName = "",
}: {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
}) {
  const lines = text.split("\n");
  return (
    <Tag className={className}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {line.split(" ").map((w, i) => (
            <Fragment key={i}>
              <span className="word-mask">
                <span className={`word-inner ${wordClassName}`}>{w}</span>
              </span>{" "}
            </Fragment>
          ))}
          {li < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </Tag>
  );
}
