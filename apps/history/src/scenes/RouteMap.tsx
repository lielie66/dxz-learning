import { useState } from "react";
import type { RouteMapScene } from "./types";

type RouteMode = "land" | "sea";

type RouteNode = {
  name: string;
  note?: string;
};

const LAND_ROUTE: RouteNode[] = [
  { name: "长安", note: "起点" },
  { name: "河西走廊", note: "今甘肃" },
  { name: "西域", note: "今新疆" },
  { name: "中亚、西亚", note: "转运" },
  { name: "欧洲、北非", note: "更远" },
];

const SEA_ROUTE: RouteNode[] = [
  { name: "东南沿海港口", note: "出发" },
  { name: "中南半岛", note: "南下" },
  { name: "马六甲海峡", note: "穿过" },
  { name: "孟加拉湾", note: "沿岸" },
  { name: "印度半岛南端、斯里兰卡", note: "最远" },
];

export function RouteMap({ mode, highlight }: RouteMapScene["props"]) {
  const [route, setRoute] = useState<RouteMode>(mode === "sea" ? "sea" : "land");
  const effectiveRoute: RouteMode = mode === "both" ? route : mode;
  const nodes = effectiveRoute === "land" ? LAND_ROUTE : SEA_ROUTE;

  return (
    <div className="route-map">
      <header className="route-head">
        <div>
          <div className="scene-kicker">路线示意</div>
          <h3>{effectiveRoute === "land" ? "陆上丝绸之路" : "海上丝绸之路"}</h3>
        </div>
        {mode === "both" && (
          <div className="route-tabs">
            <button
              type="button"
              className={effectiveRoute === "land" ? "on" : ""}
              onClick={() => setRoute("land")}
            >
              陆上
            </button>
            <button
              type="button"
              className={effectiveRoute === "sea" ? "on" : ""}
              onClick={() => setRoute("sea")}
            >
              海上
            </button>
          </div>
        )}
      </header>

      <ol className="route-line">
        {nodes.map((node, index) => (
          <li key={node.name} className={highlight === node.name ? "active" : ""}>
            <span className="route-node">
              <b>{node.name}</b>
              {node.note && <small>{node.note}</small>}
            </span>
            {index < nodes.length - 1 && <span className="route-arrow">→</span>}
          </li>
        ))}
      </ol>

      <p className="route-note">
        示意图，不按真实比例。考试写路线时，按“起点 → 经过 → 最远到达”的顺序写地名。
      </p>
      <p className="route-note">另一条海上航线：山东半岛 → 朝鲜半岛、日本。</p>
    </div>
  );
}
