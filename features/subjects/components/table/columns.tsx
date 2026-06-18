"use client";

import { ColumnDef } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { deleteSubject } from "@/features/subjects/actions/delete";
import { SourceParam, SubjectDto } from "@/features/subjects/types";
import Link from "next/link";

export const columns: ColumnDef<SubjectDto>[] = [
  {
    accessorKey: "sequence",
    header: "Sequence",
    cell: ({ row }) => <span>{row.original.sequence}</span>,
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => (
      <Link
        href={`/subjects/${row.original.id}`}
        className="font-medium hover:underline"
      >
        {row.original.title}
      </Link>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) =>
      row.original.children?.length ? (
        ""
      ) : (
        <span className="capitalize">{row.original.status}</span>
      ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const id = row.original.id;
      const deleteWithParams = deleteSubject.bind(null, id);
      return (
        <div className="flex gap-2">
          <Button asChild size="sm" variant="outline">
            <Link href={`/subjects/${id}/update?source=${SourceParam.LISTING}`}>
              Edit
            </Link>
          </Button>
          <form action={deleteWithParams}>
            <Button size="sm" variant="destructive" type="submit">
              Delete
            </Button>
          </form>
        </div>
      );
    },
  },
];
