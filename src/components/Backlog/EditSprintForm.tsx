import { useSprintDetail, useUpdateSprint } from "../../hooks/useProjectQueries";
import { Modal } from "./Modal";
import SprintForm from "./SprintForm";

interface EditSprintFormProps {
  projectId: number;
  boardId: number;
  sprintId: number;
  onClose: () => void;
}

export default function EditSprintForm({ projectId, boardId, sprintId, onClose }: EditSprintFormProps) {
  const { data: sprint, isLoading } = useSprintDetail(projectId, boardId, sprintId);
  const updateSprint = useUpdateSprint(projectId, boardId, sprintId);

  if (isLoading || !sprint) {
    return (
      <Modal title="Edit Sprint" onClose={onClose}>
        <p className="text-body-sm text-muted mt-6 py-6 text-center">{isLoading ? "Loading…" : "Couldn't load this sprint."}</p>
      </Modal>
    );
  }

  return (
    <SprintForm
      title="Edit Sprint"
      submitLabel="Save Changes"
      pendingLabel="Saving…"
      requireDirty
      defaultValues={{
        goal: sprint.goal ?? "",
        startDate: sprint.startDate ?? "",
        endDate: sprint.endDate ?? "",
      }}
      isPending={updateSprint.isPending}
      errorMessage={
        updateSprint.isError
          ? updateSprint.error instanceof Error
            ? updateSprint.error.message
            : "Couldn't save the sprint."
          : undefined
      }
      onSubmit={(data) => updateSprint.mutate(data, { onSuccess: onClose })}
      onClose={onClose}
    />
  );
}
