import { useParams } from "react-router";
import BacklogCard from "../components/Backlog/BacklogCard";
import { getSprintWithIssues } from "../data/selectors";
import { useBacklog } from "../hooks/useProjectQueries";
const getSprintIssues = getSprintWithIssues("p1");
console.log(getSprintIssues);

export default function Backlog() {
  const { projectId, boardId } = useParams();
  const { data: backlog, isLoading, error } = useBacklog(Number(projectId), Number(boardId));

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

  if (!backlog) {
    return (
      <div className="py-10 text-center">
        <p>No backlog yet.</p>
      </div>
    );
  }

  console.log(backlog);

  const SprintCard = backlog.map((sprint) => {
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

  return <div className="my-10 flex flex-col gap-6">{SprintCard}</div>;
}
