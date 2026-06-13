import { SubjectStatus as SubjectStatusType } from "@/sdk/learning-tracker/schema";

import type { SubjectDto as SubjectDtoType } from "@/sdk/learning-tracker/schema";

export const SubjectStatusEnum: Record<
  Uppercase<SubjectStatusType>,
  SubjectStatusType
> = {
  PENDING: "pending",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
};

export type SubjectDto = SubjectDtoType;
