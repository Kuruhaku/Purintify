import SummaryDonutChart from "../components/Summary/TypeDonutChart";
import SummaryBarChart from "../components/Summary/PriorityBarChart";
import WorkBarChart from "../components/Summary/WorkBarChart";
import TeamBarChart from "../components/Summary/TeamBarChart";
import { useParams } from "react-router";
import { useSummary } from "../hooks/useProjectQueries";

export default function Summary() {
  const { projectId, boardId } = useParams();
  const { data: summary, isLoading, error } = useSummary(Number(projectId), Number(boardId));

  if (isLoading) {
    return (
      <div className="py-10 text-center">
        <p>Loading Project</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-10 text-center text-red-600">
        <p>Couldn't load this board.</p>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="py-10 text-center">
        <p>No summary</p>
      </div>
    );
  }

  const { priority, status, teamWorkload, workType } = summary;
  console.log(summary);

  return (
    <section className="mt-5 md:mt-4">
      <div className="grid-rows mt-5 grid grid-cols-1 gap-6 md:mt-4 md:gap-4 xl:grid-cols-2 xl:gap-8">
        <SummaryDonutChart data={status} />
        <SummaryBarChart data={priority} />
        <WorkBarChart data={workType} />
        <TeamBarChart data={teamWorkload} />
      </div>
    </section>
  );
}
