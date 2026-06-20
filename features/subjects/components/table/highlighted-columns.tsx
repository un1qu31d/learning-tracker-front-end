"use client";

import { ColumnDef } from "@/components/data-table";
import { HighlightedSubjectDto } from "@/features/subjects/types";
import Link from "next/link";
import React from "react";
import { StatusCell } from "./cells";

export const highlightedColumns: ColumnDef<HighlightedSubjectDto>[] = [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div className="text-xs">
          {row.original.ancestors?.map((ancestor, index) => (
            <React.Fragment key={ancestor.id}>
              {index ? "/" : ""}
              <Link
                href={`/subjects/${ancestor.id}`}
                className="hover:underline inline-block max-w-[60px] truncate"
              >
                {ancestor.title}
              </Link>
            </React.Fragment>
          ))}
        </div>
        <Link
          href={`/subjects/${row.original.id}`}
          className="font-medium hover:underline"
        >
          {row.original.title}
        </Link>
      </div>
    ),
    size: 1800,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: StatusCell,
    size: undefined,
  },
];
