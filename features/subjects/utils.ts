import { SubjectDto } from "@/features/subjects/types";

type SubjectWithChildren = SubjectDto;

export function flattenSubjects(subjects: SubjectWithChildren[]): SubjectDto[] {
  return subjects.flatMap((subject) => {
    const { children, ...rest } = subject;
    return [rest, ...flattenSubjects(children ?? [])];
  });
}
