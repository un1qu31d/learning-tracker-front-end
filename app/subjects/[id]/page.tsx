import { SubjectDetailsScreen } from "@/features/subjects/screens/details";
import client from "@/sdk/learning-tracker";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function SubjectPage({ params }: Props) {
  const { id } = await params;

  const [{ data: subject }] = await Promise.all([
    client.GET("/subjects/{id}", {
      params: { path: { id: Number(id) } },
    }),
  ]);

  if (!subject) notFound();

  return (
    <SubjectDetailsScreen subject={subject} subjects={subject.children ?? []} />
  );
}
