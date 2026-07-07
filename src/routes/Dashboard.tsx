import BoardColumn from "../components/BoardColumn";

export default function Dashboard() {
  return (
    <section className="dashboard-container flex flex-col gap-5 p-10">
      <div className="dashboard-header flex flex-row justify-between">
        <h1 className="text-display-lg">Board</h1>
        <div>
          <button className="btn-primary">Release</button>
        </div>
      </div>

      <div className="dashboard-query flex flex-row items-center justify-between">
        <div className="query-leftside flex flex-row items-center gap-10">
          <input className="text-input" type="text" />
          <p>Member</p>
          <p>Epic</p>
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
