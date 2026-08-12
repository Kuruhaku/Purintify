import SummaryStatCard from "../components/Summary/StatsCard";
import SummaryDonutChart from "../components/Summary/TypeDonutChart";
import SummaryBarChart from "../components/Summary/PriorityBarChart";
import WorkBarChart from "../components/Summary/WorkBarChart";
import { CircleCheck } from "lucide-react";
import TeamBarChart from "../components/Summary/TeamBarChart";
import { getSummarySprint } from "../data/selectors";

const sprintSummary = getSummarySprint();
console.log(sprintSummary);

export default function Summary() {
  return (
    <section className="summary-container mt-5">
      <div className="stats-bar flex flex-row gap-5">
        <SummaryStatCard value={0} label="completed" icon={CircleCheck} />
        <SummaryStatCard value={5} label="updated" icon={CircleCheck} />
        <SummaryStatCard value={5} label="created" icon={CircleCheck} />
        <SummaryStatCard value={1} label="due soon" icon={CircleCheck} />
      </div>

      <div className="grid-rows mt-8 grid grid-cols-2 gap-8">
        <SummaryDonutChart data={sprintSummary.WorkType} />
        <SummaryBarChart data={sprintSummary.Priority} />
        <WorkBarChart data={sprintSummary.WorkPercentage} />
        <TeamBarChart data={sprintSummary.TeamPercentage} />
      </div>
    </section>
  );
}
