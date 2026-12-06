import { MeasureTree } from "./MeasureTree";
import { RouteMap } from "./RouteMap";
import { Timeline } from "./Timeline";
import { UNIT3_EVENTS } from "./specs";
import type { HistoryScene } from "./types";

export function SceneView({ scene }: { scene: HistoryScene }) {
  switch (scene.type) {
    case "timeline":
      return (
        <Timeline
          key={scene.props.highlight ?? "all"}
          events={UNIT3_EVENTS}
          {...scene.props}
        />
      );
    case "measureTree":
      return <MeasureTree key={scene.props.root} {...scene.props} />;
    case "routeMap":
      return <RouteMap {...scene.props} />;
    default:
      return null;
  }
}
