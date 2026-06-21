import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import { SubjectDto, SubjectStatusEnum } from "@/features/subjects/types";
import { calculateProgress, statusColorsMap } from "@/features/subjects/utils";

interface Props {
  subjects: SubjectDto[];
}

export function Statistics({ subjects }: Props) {
  if (!subjects.length) {
    return null;
  }

  const progress = calculateProgress(subjects);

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
    <div className="grid md:grid-cols-2 gap-6 p-6 ">
      <PieChartWithCustomizedLabel data={progressData} />
    </div>
  );
}
