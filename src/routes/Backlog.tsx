import BacklogCard from "../components/Backlog/BacklogCard";
import backLogData from "../data/backlog.json";

const { backlog, sprints } = backLogData;
console.log(backlog);
console.log(sprints);

const SprintCard = sprints.map((sprint) => {
  return (
    <BacklogCard
      key={sprint.id}
      name={sprint.name}
      startDate={sprint.startDate}
      endDate={sprint.endDate}
      issues={sprint.issues}
    />
  );
});

export default function Backlog() {
  return <div className="my-10 flex flex-col gap-6 px-20">{SprintCard}</div>;
}
