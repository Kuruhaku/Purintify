import BoardColumn from "../components/Board/BoardColumn";
import DashboardHeader from "../components/DashboardHeader";

export default function Dashboard() {
  return (
    <section className="dashboard-container flex flex-col gap-5 px-20 py-10">
      <DashboardHeader />

      <div className="dashboard-query flex flex-row items-center justify-between">
        <div className="query-leftside flex flex-row items-center gap-10">
          <input className="text-input" type="text" />
          <p>Member</p>
          <p>Type</p>
        </div>

        <div className="query-rightside flex flex-row gap-4">
          <p>Group By:</p>
          <button>None</button>
          <button>Insight</button>
        </div>
      </div>

      <div className="dashboard-ticket flex flex-row gap-4">
        <BoardColumn title="TO DO" />

        <BoardColumn title="IN PROGRESS" />

        <BoardColumn title="IN REVIEW" />

        <BoardColumn title="DONE" />
      </div>
    </section>
  );
}
