import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';

export async function GET() {
  try {
    // We import our dbConnect function and call it
    await dbConnect();

    // If the connection is successful, we return a success message
    return NextResponse.json(
      { success: true, message: 'Successfully connected to MongoDB.' },
      { status: 200 }
      
    );
  } catch (error) {
    // If there's an error, we return an error message
    return NextResponse.json(
      { success: false, error: `Connection failed: ${error.message}` },
      { status: 500 }
    );
  }
}