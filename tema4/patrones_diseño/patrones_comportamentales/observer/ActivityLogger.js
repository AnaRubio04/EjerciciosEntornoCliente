export class ActivityLogger {
  constructor() {
    this.entries = [];
  }

  update(notification) {
    const entry = {
      date: notification.timestamp,
      type: notification.type,
      id: notification.payload.id,
    };

    this.entries.push(entry);

    console.log("Actividad registrada:", entry.type, "ID:", entry.id);
  }
}
