import { NextResponse } from 'next/server';
import { db } from '@/db';
import { labTests } from '@/db/schema';
import { eq } from 'drizzle-orm';

/**
 * GET /api/lab-tests/[id]
 * Returns a single lab test by ID
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const [test] = await db
      .select()
      .from(labTests)
      .where(eq(labTests.id, id))
      .limit(1);
    
    if (!test) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Lab test not found' 
        },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: test
    });
  } catch (error) {
    console.error('Error fetching lab test:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch lab test' 
      },
      { status: 500 }
    );
  }
}
