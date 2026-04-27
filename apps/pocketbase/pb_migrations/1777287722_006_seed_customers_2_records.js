/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("customers");

  const record0 = new Record(collection);
    record0.set("name", "Alice Johnson");
    record0.set("phone", "555-0101");
    record0.set("email", "alice@example.com");
    record0.set("address", "123 Main St, City, State 12345");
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
    record1.set("name", "Bob Smith");
    record1.set("phone", "555-0102");
    record1.set("email", "bob@example.com");
    record1.set("address", "456 Oak Ave, City, State 67890");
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
