import { IncidentSorter } from "./IncidentSorter.js";
import { ByPriorityStrategy } from "./ByPriorityStrategy.js";
import { OldestFirstStrategy } from "./OldestFirstStrategy.js";
import { ByCategoryStrategy } from "./ByCategoryStrategy.js";
const incidents = [
  {
    id: 1,
    category: "network",
    priority: "high",
    createdAt: new Date("2026-10-05"),
  },
  {
    id: 2,
    category: "hardware",
    priority: "critical",
    createdAt: new Date("2026-10-08"),
  },
  {
    id: 3,
    category: "network",
    priority: "normal",
    createdAt: new Date("2026-10-01"),
  },
];
const sorter = new IncidentSorter(new ByPriorityStrategy());
console.table(sorter.sort(incidents));
sorter.setStrategy(new OldestFirstStrategy());
console.table(sorter.sort(incidents));
sorter.setStrategy(new ByCategoryStrategy("network"));
console.table(sorter.sort(incidents));
