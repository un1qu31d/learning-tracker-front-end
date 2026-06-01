import client from "@/sdk/learning-tracker";
import { SubjectsScreen } from "@/features/subjects/screens/main";

export default async function SubjectsPage() {
  const { data: subjects = [] } = await client.GET("/subjects");

  return <SubjectsScreen subjects={subjects} />;
}
