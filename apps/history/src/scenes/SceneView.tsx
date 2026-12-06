import { MeasureTree } from "./MeasureTree";
import { RouteMap } from "./RouteMap";
import { Timeline } from "./Timeline";
import type { HistoryScene, TimelineEvent } from "./types";

export function SceneView({
  scene,
  events,
}: {
  scene: HistoryScene;
  events: TimelineEvent[];
}) {
  switch (scene.type) {
    case "timeline":
      return (
        <Timeline
          key={`${scene.props.highlight ?? "all"}-${events[0]?.id ?? "empty"}`}
          events={events}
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
