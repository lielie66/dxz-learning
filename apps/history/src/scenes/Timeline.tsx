import { useState } from "react";
import type { TimelineEvent, TimelineScene } from "./types";

type TimelineProps = TimelineScene["props"] & {
  events: TimelineEvent[];
};

export function Timeline({
  events,
  highlight,
  title = "历史时间轴",
  showCenturyHelp = true,
}: TimelineProps) {
  const sorted = [...events].sort((a, b) => a.sort - b.sort);
  const [activeId, setActiveId] = useState<string | null>(
    highlight ?? sorted[0]?.id ?? null
  );

  return (
    <div className="timeline">
      <header className="timeline-head">
        <div>
          <div className="scene-kicker">时间线</div>
          <h3>{title}</h3>
        </div>
        <p>点一个年份，看它对应的事件。先记顺序，再记细节。</p>
      </header>

      <ol className="timeline-list">
        {sorted.map((event) => {
          const active = event.id === activeId;
          return (
            <li key={event.id} className={active ? "timeline-row active" : "timeline-row"}>
              <button type="button" onClick={() => setActiveId(event.id)}>
                <span className="timeline-year">{event.year}</span>
                <span className="timeline-rail">
                  <i className="timeline-dot" />
                </span>
                <span className="timeline-content">
                  <b>{event.title}</b>
                  {active && event.detail && (
                    <span className="timeline-detail-text">{event.detail}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {showCenturyHelp && (
        <div className="century-help">
          <b>世纪换算</b>
          <span>前 221 年 → 公元前 3 世纪</span>
          <span>25 年 → 1 世纪</span>
          <span>184 年 → 2 世纪</span>
          <em>公元前：百位数 + 1；公元后：百位数 + 1（整百除外）。</em>
        </div>
      )}
    </div>
  );
}
