import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    await dbConnect();

    const { name, email, password } = await req.json();

    if (!name) {
      return NextResponse.json({ success: false, message: 'API Error: Name is missing.' }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ success: false, message: 'User with this email already exists.' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // --- THIS IS THE NEW DEBUGGING STEP ---
    const userToCreate = {
      name: name,
      email: email,
      password: hashedPassword,
    };
    // ------------------------------------

    await User.create(userToCreate);

    return NextResponse.json({ success: true, message: 'User created successfully.' }, { status: 201 });
  } catch (error) {
    console.error("SIGNUP API ERROR:", error);
    return NextResponse.json({ success: false, error: `Server error: ${error.message}` }, { status: 500 });
  }
}