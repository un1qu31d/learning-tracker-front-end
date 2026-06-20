import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Statistics } from "@/features/subjects/components/statistics";
import { columns } from "@/features/subjects/components/table/columns";
import { highlightedColumns } from "@/features/subjects/components/table/highlighted-columns";
import { SubjectDto } from "@/features/subjects/types";
import Link from "next/link";

interface Props {
  subjects: SubjectDto[];
  highlightedSubjects: SubjectDto[];
}

export function SubjectsScreen({ subjects, highlightedSubjects }: Props) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Subjects</h1>
        <Button asChild>
          <Link href="/subjects/create">Create Subject</Link>
        </Button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Statistics subjects={subjects} />
        </div>
        <div>
          <DataTable columns={highlightedColumns} data={highlightedSubjects} />
        </div>
      </div>
      <DataTable columns={columns} data={subjects} />
    </div>
  );
}
