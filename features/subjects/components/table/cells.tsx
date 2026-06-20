import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import {
  COMPLETEDCOLOR,
  COMPLETEDICON,
  INPROGRESSCOLOR,
  INPROGRESSICON,
  PENDINGCOLOR,
  PENDINGICON,
} from "@/features/subjects/consts";
import { SubjectDto, SubjectStatusEnum } from "@/features/subjects/types";
import { calculateProgress } from "@/features/subjects/utils";
import { CellContext } from "@tanstack/react-table";

export function StatusCell({ row }: CellContext<SubjectDto, unknown>) {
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
        <PieChartWithCustomizedLabel data={progressData} hideLegend hideLabel />
      </div>
    );
  } else {
    const statusIconsMap = {
      [SubjectStatusEnum.PENDING]: PENDINGICON,
      [SubjectStatusEnum.IN_PROGRESS]: INPROGRESSICON,
      [SubjectStatusEnum.COMPLETED]: COMPLETEDICON,
    };
    const statusColorsMap = {
      [SubjectStatusEnum.PENDING]: PENDINGCOLOR,
      [SubjectStatusEnum.IN_PROGRESS]: INPROGRESSCOLOR,
      [SubjectStatusEnum.COMPLETED]: COMPLETEDCOLOR,
    };
    const Icon = statusIconsMap[row.original.status];
    const Color = statusColorsMap[row.original.status];
    return <Icon color={Color} />;
  }
}
