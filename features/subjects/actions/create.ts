"use server";

import client from "@/sdk/learning-tracker";
import { SubjectStatus } from "@/sdk/learning-tracker/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createSubject(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as SubjectStatus;
  const parentIdRaw = formData.get("parent") as string;
  const parent = parentIdRaw ? JSON.parse(parentIdRaw) : null;

  await client.POST("/subjects", {
    body: {
      title,
      status,
      ...(description && { description }),
      parent: parent ? parent : null,
    },
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  revalidatePath("/subjects");
  redirect("/subjects");
}
