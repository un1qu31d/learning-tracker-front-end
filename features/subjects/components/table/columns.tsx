"use client";

import { ColumnDef } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { deleteSubject } from "@/features/subjects/actions/delete";
import { SubjectDto } from "@/features/subjects/types";
import Link from "next/link";

export const columns: ColumnDef<SubjectDto>[] = [
  {
    accessorKey: "id",
    header: "ID",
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
    cell: ({ row }) => (
      <span className="capitalize">
        {row.original.status.replace("_", " ")}
      </span>
    ),
  },
  {
    accessorKey: "parentId",
    header: "Parent ID",
    cell: ({ row }) =>
      row.original.parent?.id != null ? (
        <Link
          href={`/subjects/${row.original.parent.id}`}
          className="hover:underline"
        >
          {row.original.parent.id}
        </Link>
      ) : (
        "-"
      ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const id = row.original.id;
      const deleteWithId = deleteSubject.bind(null, id);
      return (
        <div className="flex gap-2">
          <Button asChild size="sm" variant="outline">
            <Link href={`/subjects/${id}/update`}>Edit</Link>
          </Button>
          <form action={deleteWithId}>
            <Button size="sm" variant="destructive" type="submit">
              Delete
            </Button>
          </form>
        </div>
      );
    },
  },
];
