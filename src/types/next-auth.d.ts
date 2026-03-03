import NextAuth, { DefaultSession } from 'next-auth';

// Extend the Session type to include our custom googleAccessToken field
declare module 'next-auth' {
  interface Session {
    googleAccessToken?: string;
  }
}
