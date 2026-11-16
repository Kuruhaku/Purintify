import { useCreateSprint } from "../../hooks/useProjectQueries";
import SprintForm from "./SprintForm";

interface createSprintProps {
  projectId: number;
  boardId: number;
  onClose: () => void;
}

export default function CreateSprintForm({ projectId, boardId, onClose }: createSprintProps) {
  const createSprint = useCreateSprint(projectId, boardId);

  return (
    <SprintForm
      title="Create Sprint"
      submitLabel="Create Sprint"
      pendingLabel="Creating…"
      isPending={createSprint.isPending}
      errorMessage={
        createSprint.isError
          ? createSprint.error instanceof Error
            ? createSprint.error.message
            : "Couldn't create the sprint."
          : undefined
      }
      onSubmit={(data) => createSprint.mutate(data, { onSuccess: onClose })}
      onClose={onClose}
    />
  );
}
