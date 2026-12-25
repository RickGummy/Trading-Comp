import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

/** `next dev` only. `next build` and `next start` always run as production. */
export const devSignInEnabled = process.env.NODE_ENV === "development";

export const googleConfigured = Boolean(
  process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && process.env.AUTH_SECRET,
);

// Signs in as any email with no password, so it must never exist outside `next dev`.
const devSignIn = Credentials({
  id: "dev",
  credentials: { email: {} },
  authorize({ email }) {
    if (!devSignInEnabled || typeof email !== "string") return null;
    const address = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+$/.test(address)) return null;
    return { id: `dev:${address}`, email: address, name: address.split("@")[0] };
  },
});

// Google reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET from the environment.
export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET || (devSignInEnabled ? "local-development-only" : undefined),
  providers: [...(googleConfigured ? [Google] : []), ...(devSignInEnabled ? [devSignIn] : [])],
  pages: { signIn: "/apply" },
  callbacks: {
    // Expose the provider's stable account id (token.sub) on the session.
    session({ session, token }) {
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
