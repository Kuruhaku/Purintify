import SummaryStatCard from "../components/Summary/StatsCard";
import SummaryDonutChart from "../components/Summary/TypeDonutChart";
import SummaryBarChart from "../components/Summary/PriorityBarChart";
import WorkBarChart from "../components/Summary/WorkBarChart";
import { CircleCheck } from "lucide-react";
import TeamBarChart from "../components/Summary/TeamBarChart";
import { useParams } from "react-router";
import { useSummary } from "../hooks/useProjectQueries";
import { getSummarySprint } from "../assets/selectors";

const sprintSummary = getSummarySprint();
console.log(sprintSummary);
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
    <section className="summary-container mt-5">
      <div className="stats-bar flex flex-row gap-5">
        <SummaryStatCard value={0} label="completed" icon={CircleCheck} />
        <SummaryStatCard value={5} label="updated" icon={CircleCheck} />
        <SummaryStatCard value={5} label="created" icon={CircleCheck} />
        <SummaryStatCard value={1} label="due soon" icon={CircleCheck} />
      </div>

      <div className="grid-rows mt-8 grid grid-cols-2 gap-8">
        <SummaryDonutChart data={status} />
        <SummaryBarChart data={priority} />
        <WorkBarChart data={workType} />
        <TeamBarChart data={teamWorkload} />
      </div>
    </section>
  );
}
