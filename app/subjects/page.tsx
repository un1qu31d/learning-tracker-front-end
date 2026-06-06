import { SubjectsScreen } from "@/features/subjects/screens/main";
import client from "@/sdk/learning-tracker";

export default async function SubjectsPage() {
  const { data: subjects = [] } = await client.GET("/subjects");

  return <SubjectsScreen subjects={subjects} />;
}
