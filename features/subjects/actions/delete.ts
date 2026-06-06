"use server";

import client from "@/sdk/learning-tracker";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteSubject(id: number) {
  await client.DELETE("/subjects/{id}", {
    params: { path: { id } },
  });

  revalidatePath("/subjects");
  redirect("/subjects");
}
