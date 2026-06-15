import { CreateSubjectScreen } from "@/features/subjects/screens/create";
import { flattenSubjects } from "@/features/subjects/utils";
import client from "@/sdk/learning-tracker";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CreateSubjectPage({ params }: Props) {
  const { id } = await params;

  const [{ data: subject }, { data: rootSubjects = [] }] = await Promise.all([
    client.GET("/subjects/{id}", {
      params: { path: { id: Number(id) } },
    }),
    client.GET("/subjects"),
  ]);
  const subjects = flattenSubjects(
    rootSubjects as Parameters<typeof flattenSubjects>[0],
  );

  if (!subject) notFound();

  return <CreateSubjectScreen subject={subject} subjects={subjects} />;
}
