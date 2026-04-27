/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("customers");

  const record0 = new Record(collection);
    record0.set("name", "Acme Corporation");
    record0.set("phone", "555-1001");
    record0.set("email", "contact@acme.com");
    record0.set("address", "123 Business Ave, New York, NY");
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("name", "Tech Startup Inc");
    record1.set("phone", "555-1002");
    record1.set("email", "support@techstartup.com");
    record1.set("address", "456 Innovation Blvd, San Francisco, CA");
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})
