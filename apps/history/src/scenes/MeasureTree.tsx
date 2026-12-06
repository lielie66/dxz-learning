import { useState } from "react";
import type { MeasureTreeScene } from "./types";

export function MeasureTree({
  root,
  subtitle,
  branches,
  footnote,
}: MeasureTreeScene["props"]) {
  const [masked, setMasked] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className="measure-tree">
      <header className="measure-head">
        <div>
          <div className="scene-kicker">措施 / 要点</div>
          <h3>{root}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <button
          type="button"
          className={masked ? "measure-toggle on" : "measure-toggle"}
          aria-pressed={masked}
          onClick={() => setMasked((value) => !value)}
        >
          {masked ? "显示要点" : "遮住自测"}
        </button>
      </header>

      <div className="measure-branches">
        {branches.map((branch, branchIndex) => (
          <section
            key={branch.title}
            className={`measure-branch tone-${branch.tone ?? "blue"}`}
          >
            <h4>{branch.title}</h4>
            <ul>
              {branch.items.map((item, itemIndex) => {
                const key = `${branchIndex}-${itemIndex}`;
                const hidden = masked && !revealed[key];
                return (
                  <li key={item}>
                    {hidden ? (
                      <button
                        type="button"
                        className="measure-mask"
                        onClick={() =>
                          setRevealed((current) => ({ ...current, [key]: true }))
                        }
                      >
                        点一下看要点
                      </button>
                    ) : (
                      <span>{item}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {footnote && <p className="measure-footnote">{footnote}</p>}
    </div>
  );
}
