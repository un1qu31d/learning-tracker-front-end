import { SubjectDetailsScreen } from "@/features/subjects/screens/details";
import client from "@/sdk/learning-tracker";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

async function buildAncestors(
  parentId: number | null | undefined,
): Promise<Array<{ id: number; title: string }>> {
  const ancestors: Array<{ id: number; title: string }> = [];
  let currentId = parentId ?? null;
  console.log(currentId);

  while (currentId != null) {
    console.log(currentId);
    const { data } = await client.GET("/subjects/{id}", {
      params: { path: { id: currentId } },
    });
    if (!data) break;
    ancestors.unshift({ id: data.id, title: data.title });
    currentId = data.parent?.id ?? null;
  }

  return ancestors;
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
