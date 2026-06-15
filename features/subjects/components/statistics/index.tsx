import PieChartWithCustomizedLabel from "@/components/charts/pie-chart/with-customized-label";
import { SubjectDto } from "@/features/subjects/types";
import { geerateStatistics } from "@/features/subjects/utils";

interface Props {
  subjects: SubjectDto[];
}

export function Statistics({ subjects }: Props) {
  if (!subjects.length) {
    return null;
  }

  const statistics = geerateStatistics(subjects);

  const data = [
    { name: "Pending", value: statistics.pending, fill: "#0088FE" },
    { name: "In Progress", value: statistics.inProgress, fill: "#00C49F" },
    { name: "Completed", value: statistics.completed, fill: "#FFBB28" },
  ];

  return (
    <div className="flex gap-6 p-6">
      <PieChartWithCustomizedLabel data={data} />
    </div>
  );
}
