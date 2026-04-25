import { Status, Topic } from "./types";

export async function getAllTopics(): Promise<Topic[]> {
  return Promise.resolve([
    {
      id: 1,
      title: "English",
      description: "English",
      status: Status.InProgress,
      topics: [],
      units: [],
      statistics: {
        totalTopics: 0,
        completedTopics: 0,
        inProgressTopics: 0,
        pendingTopics: 0,
        totalUnits: 0,
        completedUnits: 0,
        inProgressUnits: 0,
        pendingUnits: 0,
      },
    },
    {
      id: 2,
      title: "Math",
      description: "Math",
      status: Status.InProgress,
      topics: [],
      units: [],
      statistics: {
        totalTopics: 0,
        completedTopics: 0,
        inProgressTopics: 0,
        pendingTopics: 0,
        totalUnits: 0,
        completedUnits: 0,
        inProgressUnits: 0,
        pendingUnits: 0,
      },
    },
  ]);
}
