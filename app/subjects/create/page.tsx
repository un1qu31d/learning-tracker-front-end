import { CreateSubjectScreen } from "@/features/subjects/screens/create";
import { flattenSubjects } from "@/features/subjects/utils";
import client from "@/sdk/learning-tracker";

export default async function CreateSubjectPage() {
  const { data: rootSubjects = [] } = await client.GET("/subjects");
  const subjects = flattenSubjects(
    rootSubjects as Parameters<typeof flattenSubjects>[0],
  );

  return <CreateSubjectScreen subjects={subjects} />;
}
