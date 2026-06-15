import { UpdateSubjectScreen } from "@/features/subjects/screens/update";
import { flattenSubjects } from "@/features/subjects/utils";
import client from "@/sdk/learning-tracker";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ [key: string]: string | string[] | undefined }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function UpdateSubjectPage({
  params,
  searchParams,
}: Props) {
  const { id } = await params;
  const { source = "" } = await searchParams;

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

  return (
    <UpdateSubjectScreen
      subject={subject}
      subjects={subjects}
      source={source?.toString()}
    />
  );
}
