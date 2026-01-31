import { NextResponse } from 'next/server';
import { db } from '@/db';
import { labTests } from '@/db/schema';

/**
 * GET /api/lab-tests
 * Returns all lab tests from the database
 */
export async function GET() {
  try {
    const allTests = await db.select().from(labTests);
    
    return NextResponse.json({
      success: true,
      data: allTests,
      count: allTests.length
    });
  } catch (error) {
    console.error('Error fetching lab tests:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch lab tests' 
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/lab-tests
 * Creates a new lab test
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['groupTests', 'testGroup', 'testName', 'testCode', 'sampleType'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Missing required fields: ${missingFields.join(', ')}` 
        },
        { status: 400 }
      );
    }
    
    // Insert new lab test
    const [newTest] = await db.insert(labTests).values(body).returning();
    
    return NextResponse.json({
      success: true,
      data: newTest
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating lab test:', error);
    
    // Handle unique constraint violation (duplicate testCode)
    if (error instanceof Error && error.message.includes('unique')) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Test code already exists' 
        },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create lab test' 
      },
      { status: 500 }
    );
  }
}
