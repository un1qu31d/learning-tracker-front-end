"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import client from "@/sdk/learning-tracker";

export async function deleteSubject(id: number) {
  await client.DELETE("/subjects/{id}", {
    params: { path: { id } },
  });

  revalidatePath("/subjects");
  redirect("/subjects");
}
