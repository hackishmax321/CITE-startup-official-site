import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/auth-guard";

import {
  updateUserSchema,
} from "@/lib/validations/user";

export async function GET(request, context) {
  try {
    const { response } = await requireRole(
      request,
      ["admin"]
    );

    if (response) return response;

    const { id } = await context.params;

    const user = await auth.api.getUser({
      query: { id },
      headers: request.headers,
    });

    if (!user) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: user,
    });

  } catch (error) {
    console.error("Get user error:", error);

    return Response.json(
      { success: false, message: "Unable to retrieve user" },
      { status: 500 }
    );
  }
}

export async function PATCH(request, context) {
  try {
    const { session, response } = await requireRole(
      request,
      ["admin"]
    );

    if (response) return response;

    const { id } = await context.params;

    const body = await request.json();

    const validation = updateUserSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        {
          success: false,
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Prevent an administrator from accidentally
    // removing their own administrative role.
    if (
      id === session.user.id &&
      data.role &&
      data.role !== "admin"
    ) {
      return Response.json(
        {
          success: false,
          message: "You cannot remove your own admin role",
        },
        { status: 403 }
      );
    }

    const existingUser = await auth.api.getUser({
      query: { id },
      headers: request.headers,
    });

    if (!existingUser) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    if (data.name) {
      await auth.api.adminUpdateUser({
        body: {
          userId: id,
          data: {
            name: data.name,
          },
        },
        headers: request.headers,
      });
    }

    if (data.role) {
      await auth.api.setRole({
        body: {
          userId: id,
          role: data.role,
        },
        headers: request.headers,
      });
    }

    const updatedUser = await auth.api.getUser({
      query: { id },
      headers: request.headers,
    });

    return Response.json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });

  } catch (error) {
    console.error("Update user error:", error);

    return Response.json(
      { success: false, message: "Unable to update user" },
      { status: 400 }
    );
  }
}

export async function DELETE(request, context) {
  try {
    const { session, response } = await requireRole(
      request,
      ["admin"]
    );

    if (response) return response;

    const { id } = await context.params;

    // Prevent self-deletion.
    if (id === session.user.id) {
      return Response.json(
        {
          success: false,
          message: "You cannot delete your own account",
        },
        { status: 403 }
      );
    }

    const existingUser = await auth.api.getUser({
      query: { id },
      headers: request.headers,
    });

    if (!existingUser) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // Do not allow deleting the last administrator.
    if (existingUser.role === "admin") {
      const admins = await auth.api.listUsers({
        query: {
          limit: 50,
          filterField: "role",
          filterValue: "admin",
          filterOperator: "eq",
        },
        headers: request.headers,
      });

      if (admins.total <= 1) {
        return Response.json(
          {
            success: false,
            message: "Cannot delete the last administrator",
          },
          { status: 409 }
        );
      }
    }

    await auth.api.removeUser({
      body: { userId: id },
      headers: request.headers,
    });

    return Response.json({
      success: true,
      message: "User deleted successfully",
    });

  } catch (error) {
    console.error("Delete user error:", error);

    return Response.json(
      { success: false, message: "Unable to delete user" },
      { status: 400 }
    );
  }
}