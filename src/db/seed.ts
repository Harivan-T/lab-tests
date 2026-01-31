import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as dotenv from 'dotenv';
import { labTests, type NewLabTest } from './schema';

// Load environment variables
dotenv.config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined in .env file');
}

const client = postgres(connectionString, { prepare: false });
const db = drizzle(client);

/**
 * Seed data for lab tests
 * Based on thyroid function tests from the assignment
 */
const seedData: NewLabTest[] = [
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "Thyroid-stimulating hormone",
    testCode: "TSH",
    labType: "Clinical Chemistry",
    sampleType: "Serum",
    containerType: "Serum separator tube",
    bodySite: "Blood",
    referenceInterval: "0.4–4.0 mIU/L",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Evaluation of thyroid function",
    specimenTransportInfo: "Room temperature",
    additionalInformation: "Primary screening test for thyroid disorders"
  },
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "Total triiodothyronine hormone",
    testCode: "T3",
    labType: "Clinical Chemistry",
    sampleType: "Serum",
    containerType: "Serum separator tube",
    bodySite: "Blood",
    referenceInterval: "1.2–2.8 nmol/L",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Assessment of hyperthyroidism",
    specimenTransportInfo: "Refrigerated if delayed",
    additionalInformation: "Interpret with TSH"
  },
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "Free thyroxine",
    testCode: "FT4",
    labType: "Clinical Chemistry",
    sampleType: "Serum",
    containerType: "Serum separator tube",
    bodySite: "Blood",
    referenceInterval: "12–22 pmol/L",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Thyroid hormone status",
    specimenTransportInfo: "Room temperature",
    additionalInformation: "Preferred over total T4"
  },
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "Thyroglobulin",
    testCode: "TG",
    labType: "Immunoassay",
    sampleType: "Serum",
    containerType: "Plain tube",
    bodySite: "Blood",
    referenceInterval: "<55 µg/L",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Follow-up of thyroid cancer",
    specimenTransportInfo: "Refrigerated",
    additionalInformation: "Interference from antibodies"
  },
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "Anti-thyroid peroxidase antibody",
    testCode: "ATPO",
    labType: "Immunology",
    sampleType: "Serum",
    containerType: "Plain tube",
    bodySite: "Blood",
    referenceInterval: "<35 IU/mL",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Autoimmune thyroid disease",
    specimenTransportInfo: "Room temperature",
    additionalInformation: "Common in Hashimoto's thyroiditis"
  },
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "TSH receptor autoantibody",
    testCode: "TRAb",
    labType: "Immunology",
    sampleType: "Serum",
    containerType: "Plain tube",
    bodySite: "Blood",
    referenceInterval: "Negative",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Graves' disease assessment",
    specimenTransportInfo: "Refrigerated",
    additionalInformation: "Used for disease monitoring"
  },
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "Free triiodothyronine",
    testCode: "FT3",
    labType: "Clinical Chemistry",
    sampleType: "Serum",
    containerType: "Serum separator tube",
    bodySite: "Blood",
    referenceInterval: "3.1–6.8 pmol/L",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Suspected T3 toxicosis",
    specimenTransportInfo: "Room temperature",
    additionalInformation: "More specific than total T3"
  },
  {
    groupTests: "Hormone",
    testGroup: "Thyroid function test",
    testName: "Thyroid peroxidase",
    testCode: "TPO",
    labType: "Immunology",
    sampleType: "Serum",
    containerType: "Plain tube",
    bodySite: "Blood",
    referenceInterval: "<60 IU/mL",
    gender: "All",
    age: "Adult",
    clinicalIndication: "Autoimmune thyroid disorders",
    specimenTransportInfo: "Room temperature",
    additionalInformation: "Elevated in autoimmune conditions"
  }
];

/**
 * Main seed function
 * Populates the database with initial lab test data
 */
async function seed() {
  try {
    console.log('🌱 Starting database seed...');
    
    // Insert seed data
    await db.insert(labTests).values(seedData);
    
    console.log(`✅ Successfully seeded ${seedData.length} lab tests`);
    
    // Close connection
    await client.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    await client.end();
    process.exit(1);
  }
}

seed();
