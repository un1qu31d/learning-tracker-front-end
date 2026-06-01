import { notFound } from "next/navigation";
import client from "@/sdk/learning-tracker";
import { UpdateSubjectScreen } from "@/features/subjects/screens/update";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function UpdateSubjectPage({ params }: Props) {
  const { id } = await params;

  const [{ data: subject }, { data: subjects = [] }] = await Promise.all([
    client.GET("/subjects/{id}", {
      params: { path: { id: Number(id) } },
    }),
    client.GET("/subjects"),
  ]);

  if (!subject) notFound();

  return <UpdateSubjectScreen subject={subject} subjects={subjects} />;
}
