import { SubjectDto } from "@/features/subjects/types";

export type EnumRecord<T extends string> = Record<Uppercase<T>, T>;

export function flattenSubjects(subjects: SubjectDto[]): SubjectDto[] {
  return subjects.flatMap((subject) => {
    const { children, ...rest } = subject;
    return [rest, ...flattenSubjects(children ?? [])];
  });
}
