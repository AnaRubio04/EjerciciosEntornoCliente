import { IncidentStore } from "./IncidentStore.js";
import { IncidentListView } from "./IncidentListView.js";
import { StatisticsView } from "./StatisticsView.js";
import { ActivityLogger } from "./ActivityLogger.js";
const store = new IncidentStore();
const listView = new IncidentListView();
const statistics = new StatisticsView(store);
const logger = new ActivityLogger();
store.subscribe(listView);
store.subscribe(statistics);
store.subscribe(logger);
store.addIncident({ id: 1, title: "Proyector sin señal", priority: "high" });
store.addIncident({
  id: 2,
  title: "No funciona la impresora",
  priority: "normal",
});
store.changePriority(2, "critical");
store.unsubscribe(listView);
store.removeIncident(1);
