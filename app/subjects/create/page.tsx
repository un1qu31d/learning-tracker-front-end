import client from "@/sdk/learning-tracker";
import { CreateSubjectScreen } from "@/features/subjects/screens/create";
import { flattenSubjects } from "@/features/subjects/utils";

export default async function CreateSubjectPage() {
  const { data: rootSubjects = [] } = await client.GET("/subjects");
  const subjects = flattenSubjects(rootSubjects as Parameters<typeof flattenSubjects>[0]);

  return <CreateSubjectScreen subjects={subjects} />;
}
