"use client";

import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import { ColumnDef } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { deleteSubject } from "@/features/subjects/actions/delete";
import { SourceParam, SubjectDto } from "@/features/subjects/types";
import { Delete, Edit, Trash } from "lucide-react";
import Link from "next/link";
import { COMPLETEDCOLOR, INPROGRESSCOLOR, PENDINGCOLOR } from "../../consts";
import { calculateProgress } from "../../utils";

export const columns: ColumnDef<SubjectDto>[] = [
  {
    accessorKey: "sequence",
    header: "Sequence",
    cell: ({ row }) => <span>{row.original.sequence}</span>,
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
    cell: ({ row }) => {
      if (row.original.children?.length) {
        const progress = calculateProgress(row.original.children);

        const progressData = [
          { name: "Pending", value: progress.pending, fill: PENDINGCOLOR },
          {
            name: "In Progress",
            value: progress.inProgress,
            fill: INPROGRESSCOLOR,
          },
          {
            name: "Completed",
            value: progress.completed,
            fill: COMPLETEDCOLOR,
          },
        ];
        return (
          <div className="w-10">
            <PieChartWithCustomizedLabel
              data={progressData}
              hideLegend
              hideLabel
            />
          </div>
        );
      } else {
        return <span className="capitalize">{row.original.status}</span>;
      }
    },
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
