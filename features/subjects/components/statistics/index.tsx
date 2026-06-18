import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import { SubjectDto } from "@/features/subjects/types";
import { calculateProgress } from "@/features/subjects/utils";

interface Props {
  subjects: SubjectDto[];
}

export function Statistics({ subjects }: Props) {
  if (!subjects.length) {
    return null;
  }

  const progress = calculateProgress(subjects);

  const progressData = [
    { name: "Pending", value: progress.pending, fill: "#0088FE" },
    { name: "In Progress", value: progress.inProgress, fill: "#00C49F" },
    { name: "Completed", value: progress.completed, fill: "#FFBB28" },
  ];

  return (
    <div className="flex gap-6 p-6">
      <PieChartWithCustomizedLabel data={progressData} />
    </div>
  );
}
