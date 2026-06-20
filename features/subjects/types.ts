import type { SubjectDto as SubjectDtoType } from "@/sdk/learning-tracker/schema";
import { SubjectStatus as SubjectStatusType } from "@/sdk/learning-tracker/schema";
import { EnumRecord } from "./utils";

export const SourceParam = {
  LISTING: "listing",
} as const;

export const SubjectStatusEnum: EnumRecord<SubjectStatusType> = {
  PENDING: "pending",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
} as const;

export type SubjectDto = SubjectDtoType;

export type HighlightedSubjectDto = SubjectDtoType & {
  ancestors?: SubjectDto[];
};
