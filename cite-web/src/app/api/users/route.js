import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/auth-guard";

import {
  createUserSchema,
} from "@/lib/validations/user";

export async function GET(request) {
  try {
    const { response } = await requireRole(
      request,
      ["admin"]
    );

    if (response) return response;

    const { searchParams } = new URL(request.url);

    const limit = Math.min(
      Math.max(Number(searchParams.get("limit")) || 20, 1),
      50
    );

    const offset = Math.max(
      Number(searchParams.get("offset")) || 0,
      0
    );

    const result = await auth.api.listUsers({
      query: {
        limit,
        offset,
      },
      headers: request.headers,
    });

    return Response.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("List users error:", error);

    return Response.json(
      { success: false, message: "Unable to retrieve users" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { response } = await requireRole(
      request,
      ["admin"]
    );

    if (response) return response;

    const body = await request.json();

    const validation = createUserSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        {
          success: false,
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { name, email, password, role } = validation.data;

    const result = await auth.api.createUser({
      body: {
        name,
        email,
        password,
        role,
      },
      headers: request.headers,
    });

    return Response.json(
      {
        success: true,
        message: "User created successfully",
        data: result,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Create user error:", error);

    return Response.json(
      { success: false, message: "Unable to create user" },
      { status: 400 }
    );
  }
}