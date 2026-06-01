"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import client from "@/sdk/learning-tracker";
import { SubjectStatus } from "@/sdk/learning-tracker/schema";

export async function updateSubject(id: number, formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as SubjectStatus;
  const parentIdRaw = formData.get("parentId") as string;
  const parentId = parentIdRaw ? Number(parentIdRaw) : null;

  await client.PUT("/subjects/{id}", {
    params: { path: { id } },
    body: {
      title,
      status,
      ...(description && { description }),
      parentId,
    },
    bodySerializer(body) {
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(
        body as Record<string, unknown>
      )) {
        if (value !== undefined && value !== null) {
          params.append(key, String(value));
        }
      }
      return params.toString();
    },
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  revalidatePath("/subjects");
  revalidatePath(`/subjects/${id}`);
  redirect(`/subjects/${id}`);
}
