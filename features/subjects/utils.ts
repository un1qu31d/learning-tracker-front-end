import { SubjectDto } from "@/features/subjects/types";
import client from "@/sdk/learning-tracker";

export type SubjectStatisticsDto = {
  pending: number;
  inProgress: number;
  completed: number;
  total: number;
};

export type SubjectProgressDto = {
  pending: number;
  inProgress: number;
  completed: number;
};

export type EnumRecord<T extends string> = Record<Uppercase<T>, T>;

export function flattenSubjects(subjects: SubjectDto[]): SubjectDto[] {
  return subjects.flatMap((subject) => {
    const { children, ...rest } = subject;
    return [rest, ...flattenSubjects(children ?? [])];
  });
}

export function generateStatistics(
  subjects: SubjectDto[],
): SubjectStatisticsDto {
  return subjects.reduce(
    (acc, subject) => {
      if (subject.children?.length) {
        const statistics = generateStatistics(subject.children ?? []);
        acc.pending += statistics.pending;
        acc.inProgress += statistics.inProgress;
        acc.completed += statistics.completed;
        acc.total += statistics.total;
      } else {
        if (subject.status === "pending") {
          acc.pending++;
        } else if (subject.status === "in_progress") {
          acc.inProgress++;
        } else if (subject.status === "completed") {
          acc.completed++;
        }
        acc.total++;
      }
      return acc;
    },
    {
      pending: 0,
      inProgress: 0,
      completed: 0,
      total: 0,
    },
  );
}

export function calculateProgress(subjects: SubjectDto[]): SubjectProgressDto {
  const subjectsProgress: SubjectProgressDto[] = subjects.map((subject) => {
    if (subject.children?.length) {
      return calculateProgress(subject.children);
    } else {
      return {
        pending: subject.status === "pending" ? 100 : 0,
        inProgress: subject.status === "in_progress" ? 100 : 0,
        completed: subject.status === "completed" ? 100 : 0,
      };
    }
  });
  return {
    pending: subjectsProgress.reduce(
      (total, subjectProgress) =>
        total + subjectProgress.pending / subjectsProgress.length,
      0,
    ),
    inProgress: subjectsProgress.reduce(
      (total, subjectProgress) =>
        total + subjectProgress.inProgress / subjectsProgress.length,
      0,
    ),
    completed: subjectsProgress.reduce(
      (total, subjectProgress) =>
        total + subjectProgress.completed / subjectsProgress.length,
      0,
    ),
  };
}

export async function buildAncestors(
  parentId: number | undefined,
): Promise<Array<SubjectDto>> {
  const ancestors: Array<SubjectDto> = [];
  let currentId = parentId ?? null;

  while (currentId != null) {
    const { data: parent } = await client.GET("/subjects/{id}", {
      params: { path: { id: currentId } },
    });
    if (!parent) break;
    ancestors.unshift(parent);
    currentId = parent.parent?.id ?? null;
  }

  return ancestors;
}
