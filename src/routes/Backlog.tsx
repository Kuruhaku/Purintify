import BacklogCard from "../components/Backlog/BacklogCard";
// import { getBacklogIssues } from "../data/selectors";
import { getSprintWithIssues } from "../data/selectors";

// const { sprints } = backLogData;
const getSprintIssues = getSprintWithIssues("p1");
// const getBacklog = getBacklogIssues("p1");
// console.log(getSprintIssues);
// console.log(getBacklog);

const SprintCard = getSprintIssues.map((sprint) => {
  return (
    <BacklogCard
      key={sprint.id}
      name={sprint.name}
      startDate={sprint.start_date}
      endDate={sprint.end_date}
      issues={sprint.issues}
    />
  );
});

export default function Backlog() {
  return <div className="my-10 flex flex-col gap-6">{SprintCard}</div>;
}
