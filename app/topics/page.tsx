import { getAllTopics } from "@/features/topics/sdk";
import TopicsScreen from "@/features/topics/screen";

export default async function TopicsPage() {
  const topics = await getAllTopics();

  return <TopicsScreen topics={topics} />;
}
