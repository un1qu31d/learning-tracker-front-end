import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import { SubjectDto, SubjectStatusEnum } from "@/features/subjects/types";
import {
  calculateProgress,
  statusColorsMap,
  statusIconsMap,
} from "@/features/subjects/utils";
import { CellContext } from "@tanstack/react-table";

export function StatusCell({ row }: CellContext<SubjectDto, unknown>) {
  if (row.original.children?.length) {
    const progress = calculateProgress(row.original.children);

    const progressData = [
      {
        name: "Pending",
        value: progress.pending,
        fill: statusColorsMap[SubjectStatusEnum.PENDING],
      },
      {
        name: "In Progress",
        value: progress.inProgress,
        fill: statusColorsMap[SubjectStatusEnum.IN_PROGRESS],
      },
      {
        name: "Completed",
        value: progress.completed,
        fill: statusColorsMap[SubjectStatusEnum.COMPLETED],
      },
    ];

    return (
      <div className="w-10">
        <PieChartWithCustomizedLabel data={progressData} hideLegend hideLabel />
      </div>
    );
  } else {
    const Icon = statusIconsMap[row.original.status];
    const Color = statusColorsMap[row.original.status];
    return <Icon color={Color} />;
  }
}
