import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import { SubjectDto } from "@/features/subjects/types";
import { calculateProgress } from "@/features/subjects/utils";
import { COMPLETEDCOLOR, INPROGRESSCOLOR, PENDINGCOLOR } from "../../consts";

interface Props {
  subjects: SubjectDto[];
}

export function Statistics({ subjects }: Props) {
  if (!subjects.length) {
    return null;
  }

  const progress = calculateProgress(subjects);

  const progressData = [
    { name: "Pending", value: progress.pending, fill: PENDINGCOLOR },
    { name: "In Progress", value: progress.inProgress, fill: INPROGRESSCOLOR },
    { name: "Completed", value: progress.completed, fill: COMPLETEDCOLOR },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 ">
      <PieChartWithCustomizedLabel data={progressData} />
    </div>
  );
}
