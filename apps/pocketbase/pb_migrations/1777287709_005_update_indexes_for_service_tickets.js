/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("service_tickets");
  collection.indexes.push("CREATE UNIQUE INDEX idx_service_tickets_ticket_id ON service_tickets (ticket_id)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("service_tickets");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_service_tickets_ticket_id"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
