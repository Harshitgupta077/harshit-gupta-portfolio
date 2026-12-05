import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
      authorization: { params: { scope: "read:user user:email" } },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  callbacks: {
    async signIn({ profile }) {
      const login = (profile as { login?: unknown } | undefined)?.login;
      const adminUser = process.env.GITHUB_ADMIN_USER?.toLowerCase();
      return (
        typeof login === "string" &&
        Boolean(adminUser) &&
        login.toLowerCase() === adminUser
      );
    },
    async jwt({ token, profile }) {
      const login = (profile as { login?: unknown } | undefined)?.login;
      if (typeof login === "string") {
        token.githubLogin = login.toLowerCase();
      }
      return token;
    },
  },
};
