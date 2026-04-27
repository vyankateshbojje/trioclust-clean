/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("repair_logs");
  collection.listRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\" || @request.auth.role = \"intern\" || ticket_id.customer_id.email = @request.auth.email";
  collection.viewRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\" || @request.auth.role = \"intern\" || ticket_id.customer_id.email = @request.auth.email";
  collection.createRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\" || @request.auth.role = \"intern\"";
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("repair_logs");
  collection.listRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\"";
  collection.viewRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\"";
  collection.createRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\"";
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
