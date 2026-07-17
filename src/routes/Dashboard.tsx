import BoardColumn from "../components/Board/BoardColumn";
import BoardTask from "../components/Board/BoardTask";
import { getIssuesByStatus } from "../data/selectors";

const getIssues = getIssuesByStatus("s1");
console.log(getIssues);

export default function Dashboard() {
  const generateBoardColumn = Object.entries(getIssues).map(([status, issues]) => (
    <BoardColumn key={status} title={status} data={issues} />
  ));

  return (
    <section className="dashboard-container flex flex-col gap-5 py-10">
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

      <div className="dashboard-ticket flex flex-row gap-4">{generateBoardColumn}</div>

      <BoardTask />
    </section>
  );
}
