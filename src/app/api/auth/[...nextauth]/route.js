import NextAuth from "next-auth";
import { authOptions } from "@/lib/authOptions"; // Import from our new file

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };