import { SubjectDetailsScreen } from "@/features/subjects/screens/details";
import { buildAncestors } from "@/features/subjects/utils";
import client from "@/sdk/learning-tracker";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SubjectPage({ params }: Props) {
  const { id } = await params;

  const { data: subject } = await client.GET("/subjects/{id}", {
    params: { path: { id: Number(id) } },
  });

  if (!subject) notFound();

  const ancestors = await buildAncestors(subject.parent?.id);

  return (
    <SubjectDetailsScreen
      subject={subject}
      subjects={subject.children ?? []}
      ancestors={ancestors}
    />
  );
}
