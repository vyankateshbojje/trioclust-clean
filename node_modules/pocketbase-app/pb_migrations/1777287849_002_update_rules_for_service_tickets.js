/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("service_tickets");
  collection.listRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\" || @request.auth.role = \"intern\" || customer_id.email = @request.auth.email";
  collection.viewRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\" || @request.auth.role = \"intern\" || customer_id.email = @request.auth.email";
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("service_tickets");
  collection.listRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\" || customer_id.email = @request.auth.email";
  collection.viewRule = "@request.auth.role = \"admin\" || @request.auth.role = \"staff\" || customer_id.email = @request.auth.email";
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
