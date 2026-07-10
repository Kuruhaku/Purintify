import SummaryStatCard from "../components/SummaryStatsCard";
import SummaryCircleChart from "../components/SummaryCircleChart";
import SummaryBarChart from "../components/PriorityBarChart";
import WorkBarChart from "../components/WorkBarChart";
import { CircleCheck } from "lucide-react";

export default function Summary() {
  return (
    <section className="summary-container my-10 px-20">
      <div className="stats-bar flex flex-row gap-5">
        <SummaryStatCard value={0} label="completed" icon={CircleCheck} />
        <SummaryStatCard value={5} label="updated" icon={CircleCheck} />
        <SummaryStatCard value={5} label="created" icon={CircleCheck} />
        <SummaryStatCard value={1} label="due soon" icon={CircleCheck} />
      </div>

      <div className="grid-rows mt-5 grid grid-cols-2 gap-5">
        <SummaryCircleChart />
        <SummaryBarChart />
        <WorkBarChart
          data={[
            { type: "Task", percentage: 60 },
            { type: "Story", percentage: 20 },
            { type: "Subtask", percentage: 20 },
            { type: "Epic", percentage: 0 },
          ]}
        />
      </div>
    </section>
  );
}
