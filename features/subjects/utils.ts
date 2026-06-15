import { SubjectDto } from "@/features/subjects/types";

export type SubjectStatisticsDto = {
  pending: number;
  inProgress: number;
  completed: number;
  total: number;
};

export type EnumRecord<T extends string> = Record<Uppercase<T>, T>;

export function flattenSubjects(subjects: SubjectDto[]): SubjectDto[] {
  return subjects.flatMap((subject) => {
    const { children, ...rest } = subject;
    return [rest, ...flattenSubjects(children ?? [])];
  });
}

export function geerateStatistics(
  subjects: SubjectDto[],
): SubjectStatisticsDto {
  return subjects.reduce(
    (acc, subject) => {
      if (subject.children?.length) {
        const statistics = geerateStatistics(subject.children ?? []);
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
