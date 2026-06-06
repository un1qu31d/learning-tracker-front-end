import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { columns } from "@/features/subjects/components/table/columns";
import { SubjectDto } from "@/features/subjects/types";
import Link from "next/link";

interface Props {
  subjects: SubjectDto[];
}

export function SubjectsScreen({ subjects }: Props) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Subjects</h1>
        <Button asChild>
          <Link href="/subjects/create">Create Subject</Link>
        </Button>
      </div>
      <DataTable columns={columns} data={subjects} />
    </div>
  );
}
