import { Activity } from "../composite/Activity.js";

export class ActivityAdapter {
  constructor(legacyAPI) {
    this.legacyAPI = legacyAPI;
  }

  getActivities() {
    const oldActivities = this.legacyAPI.getActivities();

    const activities = [];

    for (const oldActivity of oldActivities) {
      const activity = new Activity(
        oldActivity.id,
        oldActivity.titulo,
        oldActivity.duracion,
        oldActivity.tipo,
      );

      activities.push(activity);
    }

    return activities;
  }
}
