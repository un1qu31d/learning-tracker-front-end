import { SubjectDto } from "@/features/subjects/types";
import { CellContext } from "@tanstack/react-table";
import { StatusIcon } from "../status-icon";

export function StatusCell({ row }: CellContext<SubjectDto, unknown>) {
  return <StatusIcon subject={row.original} />;
}
