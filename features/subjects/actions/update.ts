"use server";

import { SourceParam } from "@/features/subjects/types";
import client from "@/sdk/learning-tracker";
import { SubjectStatus } from "@/sdk/learning-tracker/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import qs from "qs";

export async function updateSubject(
  id: number,
  source: string,
  formData: FormData,
) {
  const sequence = Number(formData.get("sequence"));
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const note = formData.get("note") as string;
  const status = formData.get("status") as SubjectStatus;
  const parentRaw = formData.get("parent") as string;
  const parent = parentRaw ? JSON.parse(parentRaw) : null;

  await client.PUT("/subjects/{id}", {
    params: { path: { id } },
    body: {
      sequence,
      title,
      status,
      ...(description && { description }),
      ...(note && { note }),
      parent: parent ? parent : null,
    },
    bodySerializer: qs.stringify,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  const path = `/subjects/${source === SourceParam.LISTING ? (parent ? parent.id : "") : id}`;

  revalidatePath(path);
  redirect(path);
}
