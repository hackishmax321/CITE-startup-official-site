import { auth } from "@/lib/auth";

const rolePermissions = {
  admin: {
    project: ["read", "create", "update", "delete"],
    partner: ["read", "create", "update", "delete"],
    contact: ["read", "update", "delete"],
    user: ["read", "create", "update", "delete"],
  },

  developer: {
    project: ["read", "create", "update"],
    partner: ["read"],
  },

  viewer: {
    project: ["read"],
    partner: ["read"],
  },
};

export async function getSession(request) {
  return auth.api.getSession({
    headers: request.headers,
  });
}

export async function requireRole(request, allowedRoles) {
  const session = await getSession(request);

  if (!session) {
    return {
      session: null,
      response: Response.json(
        { success: false, message: "Authentication required" },
        { status: 401 }
      ),
    };
  }

  if (!allowedRoles.includes(session.user.role)) {
    return {
      session,
      response: Response.json(
        { success: false, message: "Access denied" },
        { status: 403 }
      ),
    };
  }

  return {
    session,
    response: null,
  };
}

export async function requirePermission(
  request,
  resource,
  action
) {
  const session = await getSession(request);

  if (!session) {
    return {
      session: null,
      response: Response.json(
        { success: false, message: "Authentication required" },
        { status: 401 }
      ),
    };
  }

  const permissions =
    rolePermissions[session.user.role];

  const allowed =
    permissions?.[resource]?.includes(action);

  if (!allowed) {
    return {
      session,
      response: Response.json(
        { success: false, message: "Insufficient permissions" },
        { status: 403 }
      ),
    };
  }

  return {
    session,
    response: null,
  };
}