import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin as adminPlugin } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";

import { db, mongoClient } from "@/lib/mongodb";

import {
  ac,
  admin,
  developer,
  viewer,
} from "@/lib/permissions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

if (!process.env.BETTER_AUTH_SECRET) {
  throw new Error("Missing BETTER_AUTH_SECRET");
}

if (!process.env.BETTER_AUTH_URL) {
  throw new Error("Missing BETTER_AUTH_URL");
}

export const auth = betterAuth({
  appName: "SmartDev",

  baseURL: process.env.BETTER_AUTH_URL,

  secret: process.env.BETTER_AUTH_SECRET,

  trustedOrigins: siteUrl ? [siteUrl] : [],

  database: mongodbAdapter(db, {
    client: mongoClient,
  }),

  emailAndPassword: {
    enabled: true,

    // Users must log in after registering.
    autoSignIn: false,

    minPasswordLength: 12,
    maxPasswordLength: 128,
  },

  plugins: [
    adminPlugin({
      ac,

      roles: {
        admin,
        developer,
        viewer,
      },

      defaultRole: "viewer",
      adminRoles: ["admin"],
    }),

    // Keep this last.
    nextCookies(),
  ],
});