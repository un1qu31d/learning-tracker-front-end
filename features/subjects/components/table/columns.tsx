"use client";

import { ColumnDef } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { deleteSubject } from "@/features/subjects/actions/delete";
import { SourceParam, SubjectDto } from "@/features/subjects/types";
import { Edit, Trash } from "lucide-react";
import Link from "next/link";
import { StatusCell } from "./cells";

export const columns: ColumnDef<SubjectDto>[] = [
  {
    accessorKey: "sequence",
    header: "Sequence",
    size: undefined,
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
    size: 1800,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: StatusCell,
    size: undefined,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const id = row.original.id;
      const deleteWithParams = deleteSubject.bind(null, id);
      return (
        <div className="flex gap-2">
          <Button asChild size="icon" variant="outline">
            <Link href={`/subjects/${id}/update?source=${SourceParam.LISTING}`}>
              <Edit />
            </Link>
          </Button>
          <form action={deleteWithParams}>
            <Button size="icon" variant="destructive" type="submit">
              <Trash />
            </Button>
          </form>
        </div>
      );
    },
    size: undefined,
  },
];
