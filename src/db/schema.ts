import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Lab Tests table schema
 * Stores information about laboratory tests including thyroid and hormone tests
 */
export const labTests = pgTable("lab_tests", {
  id: uuid("id").defaultRandom().primaryKey(),
  groupTests: text("group_tests").notNull(),
  testGroup: text("test_group").notNull(),
  testName: text("test_name").notNull(),
  testCode: text("test_code").notNull().unique(),
  labType: text("lab_type"),
  sampleType: text("sample_type").notNull(),
  containerType: text("container_type"),
  bodySite: text("body_site"),
  referenceInterval: text("reference_interval"),
  gender: text("gender"),
  age: text("age"),
  clinicalIndication: text("clinical_indication"),
  specimenTransportInfo: text("specimen_transport_info"),
  additionalInformation: text("additional_information"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Type inference for insert and select operations
export type LabTest = typeof labTests.$inferSelect;
export type NewLabTest = typeof labTests.$inferInsert;
