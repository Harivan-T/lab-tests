import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/db';
import { labTests } from '@/db/schema';
import { eq } from 'drizzle-orm';

/**
 * Test details page - displays full information about a single lab test
 */
export default async function TestDetailsPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  
  const [test] = await db
    .select()
    .from(labTests)
    .where(eq(labTests.id, id))
    .limit(1);
  
  if (!test) {
    notFound();
  }
  
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link 
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to all tests
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 bg-blue-600 text-white">
            <h1 className="text-2xl font-bold">{test.testName}</h1>
            <p className="text-blue-100 mt-1">Code: {test.testCode}</p>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DetailField label="Group Tests" value={test.groupTests} />
              <DetailField label="Test Group" value={test.testGroup} />
              <DetailField label="Lab Type" value={test.labType} />
              <DetailField label="Sample Type" value={test.sampleType} />
              <DetailField label="Container Type" value={test.containerType} />
              <DetailField label="Body Site" value={test.bodySite} />
              <DetailField label="Gender" value={test.gender} />
              <DetailField label="Age" value={test.age} />
              <DetailField 
                label="Reference Interval" 
                value={test.referenceInterval} 
                highlight 
              />
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <DetailField 
                label="Clinical Indication" 
                value={test.clinicalIndication} 
                fullWidth 
              />
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <DetailField 
                label="Specimen Transport Info" 
                value={test.specimenTransportInfo} 
                fullWidth 
              />
            </div>

            {test.additionalInformation && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <DetailField 
                  label="Additional Information" 
                  value={test.additionalInformation} 
                  fullWidth 
                />
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Created: {new Date(test.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable component for displaying field details
 */
function DetailField({ 
  label, 
  value, 
  fullWidth = false,
  highlight = false 
}: { 
  label: string; 
  value: string | null; 
  fullWidth?: boolean;
  highlight?: boolean;
}) {
  return (
    <div className={fullWidth ? 'col-span-full' : ''}>
      <dt className="text-sm font-medium text-gray-600">{label}</dt>
      <dd className={`mt-1 text-sm ${highlight ? 'text-blue-600 font-semibold' : 'text-gray-900'}`}>
        {value || 'Not specified'}
      </dd>
    </div>
  );
}
