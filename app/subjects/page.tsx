import { SubjectsScreen } from "@/features/subjects/screens/main";
import { SubjectStatusEnum } from "@/features/subjects/types";
import { buildAncestors } from "@/features/subjects/utils";
import client from "@/sdk/learning-tracker";

export default async function SubjectsPage() {
  const { data: subjects = [] } = await client.GET("/subjects", {
    params: {
      query: {},
    },
  });
  const { data: inProgressSubjects = [] } = await client.GET("/subjects", {
    params: {
      query: {
        parentId: 0,
        status: SubjectStatusEnum.IN_PROGRESS,
      },
    },
  });

  const highlightedSubjects = await Promise.all(
    inProgressSubjects
      .filter((subject) => !subject.children?.length)
      .map(async (subject) => ({
        ...subject,
        ancestors: await buildAncestors(subject.parent?.id),
      })),
  );

  return (
    <SubjectsScreen
      subjects={subjects}
      highlightedSubjects={highlightedSubjects}
    />
  );
}
