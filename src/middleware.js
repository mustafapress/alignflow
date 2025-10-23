import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req) {

  
  const session = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  const isGuest = req.cookies.get('guest-mode')?.value === 'true';


  if (!session && !isGuest) {
    console.log('BLOCKING: Redirecting to /login.');
    const loginUrl = new URL('/login', req.url);
    return NextResponse.redirect(loginUrl);
  }


  return NextResponse.next();
}

// This tells the middleware to ONLY protect the homepage
export const config = {
  matcher: ['/'],
};