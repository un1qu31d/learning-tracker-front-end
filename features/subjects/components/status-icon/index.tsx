import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import { SubjectDto, SubjectStatusEnum } from "@/features/subjects/types";
import {
  calculateProgress,
  statusColorsMap,
  statusIconsMap,
} from "@/features/subjects/utils";

interface Props {
  subject: SubjectDto;
}

export function StatusIcon({ subject }: Props) {
  if (subject.children?.length) {
    const progress = calculateProgress(subject.children);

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
    const Icon = statusIconsMap[subject.status];
    const Color = statusColorsMap[subject.status];
    return <Icon className="mx-auto" color={Color} />;
  }
}
