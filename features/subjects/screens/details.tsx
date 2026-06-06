import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { deleteSubject } from "@/features/subjects/actions/delete";
import { columns } from "@/features/subjects/components/table/columns";
import { SubjectDto } from "@/features/subjects/types";
import Link from "next/link";
import { Fragment } from "react";

interface Props {
  subject: SubjectDto;
  subjects: SubjectDto[];
  ancestors: Array<{ id: number; title: string }>;
}

export function SubjectDetailsScreen({ subject, subjects, ancestors }: Props) {
  const deleteWithId = deleteSubject.bind(null, subject.id);

  return (
    <div className="flex flex-col gap-6 p-6">
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link
          href="/subjects"
          className="hover:text-foreground hover:underline"
        >
          Subjects
        </Link>
        {ancestors.map((ancestor) => (
          <Fragment key={ancestor.id}>
            <span>/</span>
            <Link
              href={`/subjects/${ancestor.id}`}
              className="hover:text-foreground hover:underline"
            >
              {ancestor.title}
            </Link>
          </Fragment>
        ))}
        <span>/</span>
        <span className="text-foreground">{subject.title}</span>
      </nav>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{subject.title}</h1>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/subjects">Back</Link>
          </Button>
          <Button asChild>
            <Link href={`/subjects/${subject.id}/create`}>Add Sub-Subject</Link>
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
          {subject.parent?.id != null ? (
            <Link
              href={`/subjects/${subject.parent.id}`}
              className="hover:underline"
            >
              #{subject.parent.id}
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
