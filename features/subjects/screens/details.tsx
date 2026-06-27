import { DataTable } from "@/components/data-table";
import { MarkdownPreview } from "@/components/markdown-preview";
import { Button } from "@/components/ui/button";
import { deleteSubject } from "@/features/subjects/actions/delete";
import { Statistics } from "@/features/subjects/components/statistics";
import { columns } from "@/features/subjects/components/table/columns";
import { SubjectDto } from "@/features/subjects/types";
import Link from "next/link";
import { Fragment } from "react";
import { StatusIcon } from "../components/status-icon";

interface Props {
  subject: SubjectDto;
  subjects: SubjectDto[];
  ancestors: Array<{ id: number; title: string }>;
}

export function SubjectDetailsScreen({ subject, subjects, ancestors }: Props) {
  const deleteWithParams = deleteSubject.bind(null, subject.id);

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
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <span>{subject.title}</span>
          <StatusIcon subject={subject} />
        </h1>
        <div className="flex gap-2">
          <Button asChild>
            <Link href={`/subjects/${subject.id}/create`}>Create Subject</Link>
          </Button>
          <Button asChild>
            <Link href={`/subjects/${subject.id}/update`}>Edit</Link>
          </Button>
          <form action={deleteWithParams}>
            <Button type="submit" variant="destructive">
              Delete
            </Button>
          </form>
        </div>
      </div>
      {subject.note && (
        <div className="rounded-lg border border-border p-4">
          <MarkdownPreview content={subject.note} />
        </div>
      )}
      {!!subjects.length && (
        <>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <Statistics subjects={subjects} />
            </div>
          </div>
          <DataTable columns={columns} data={subjects} />
        </>
      )}
    </div>
  );
}
