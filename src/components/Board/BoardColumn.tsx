import BoardCard from "./BoardCard";
interface BoardColumnProps {
  title: string;
  data: {
    id: string;
    key: string;
    title: string;
    type: string;
    status: string;
    priority: string;
    estimate: number | null;
    dueDate: string | null;
    dueDateFlag: string | null;
    assignee: {
      id: string;
      initials: string;
      avatarColor: string;
    } | null;
  }[];
}

export default function BoardColumn({ title, data }: BoardColumnProps) {
  const dataCard = data.filter((i) => i.status === title).map((issue) => <BoardCard key={issue.id} data={issue} />);

  return (
    <div className="dashboard-column bg-surface-card/40 flex w-1/4 flex-col gap-4 rounded-2xl p-3">
      <div className="column-header bg-">
        <h1>{title}</h1>
      </div>

      <div className="column-card flex flex-col gap-4">{dataCard}</div>
    </div>
  );
}
