import { createAuthClient } from "better-auth/react";

import { adminClient } from "better-auth/client/plugins";

import {
  ac,
  admin,
  developer,
  viewer,
} from "@/lib/permissions";

export const authClient = createAuthClient({
  plugins: [
    adminClient({
      ac,

      roles: {
        admin,
        developer,
        viewer,
      },
    }),
  ],
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = authClient;