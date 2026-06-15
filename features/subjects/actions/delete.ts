"use server";

import client from "@/sdk/learning-tracker";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteSubject(id: number) {
  const { data: subject } = await client.DELETE("/subjects/{id}", {
    params: { path: { id } },
  });

  const path = subject?.parent ? `/subjects/${subject.parent.id}` : `/subjects`;

  revalidatePath(path);
  redirect(path);
}
