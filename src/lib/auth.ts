import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      // Only request basic profile scopes; Gemini is called with a server-side API key
      authorization: {
        params: {
          scope: "openid email profile",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      // On first sign-in, persist the Google OAuth access token to the JWT
      if (account) {
        token.googleAccessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      // Make the Google access token available in the client session
      session.googleAccessToken = token.googleAccessToken as string;
      return session;
    },
  },
});
