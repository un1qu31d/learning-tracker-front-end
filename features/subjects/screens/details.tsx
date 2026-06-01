import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { deleteSubject } from "@/features/subjects/actions/delete";
import { columns } from "@/features/subjects/components/table/columns";
import { SubjectDto } from "@/features/subjects/types";
import Link from "next/link";

interface Props {
  subject: SubjectDto;
  subjects: SubjectDto[];
}

export function SubjectDetailsScreen({ subject, subjects }: Props) {
  const deleteWithId = deleteSubject.bind(null, subject.id);

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{subject.title}</h1>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/subjects">Back</Link>
          </Button>
          <Button asChild>
            <Link href={`/subjects/${subject.id}/update`}>Edit</Link>
          </Button>
          <form action={deleteWithId}>
            <Button type="submit" variant="destructive">
              Delete
            </Button>
          </form>
        </div>
      </div>

      <div className="flex max-w-lg flex-col gap-4 rounded-lg border p-6">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">ID</span>
          <span>{subject.id}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Title</span>
          <span>{subject.title}</span>
        </div>
        {subject.description && (
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">Description</span>
            <span>{subject.description}</span>
          </div>
        )}
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Status</span>
          <span className="capitalize">{subject.status.replace("_", " ")}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Parent Subject</span>
          {subject.parentId != null ? (
            <Link
              href={`/subjects/${subject.parentId}`}
              className="hover:underline"
            >
              #{subject.parentId}
            </Link>
          ) : (
            <span className="text-muted-foreground">None</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Subjects</h2>
        <DataTable columns={columns} data={subjects} />
      </div>
    </div>
  );
}
