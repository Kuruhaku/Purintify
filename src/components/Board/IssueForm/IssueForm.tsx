import { useForm, useWatch } from "react-hook-form";
import type { AllSprints, AllTeams, IssueFormVal, IssueType, ProjectMember } from "../../../types/Index";
import { useParentIssueOptions } from "../../../hooks/useProjectQueries";
import { Trash } from "lucide-react";

interface IssueFormProps {
  issueId: number | undefined;
  defaultValues: IssueFormVal;
  onSubmit: (data: IssueFormVal) => void;
  onDelete?: (id: number, name: string) => void;
  submitLabel: string;
  children?: React.ReactNode;
  projectId: number;
  boardId: number;
  preloadedUsers: ProjectMember[];
  preloadedSprints: AllSprints[];
  preloadedTeams: AllTeams[];
}
interface FormRowParam {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

const ParentRules: Record<IssueType, IssueType[]> = {
  Epic: [],
  Story: ["Epic"],
  Task: ["Epic"],
  Bug: ["Epic"],
  Subtask: ["Story", "Task", "Bug"],
};

const nullableNumber = {
  setValueAs: (v: string | number | null | undefined) => (v === "" || v === null || v === undefined ? null : Number(v)),
};

const FormDesign =
  "detail-input w-40 min-w-0 rounded-md border border-hairline bg-canvas-soft p-2 " +
  "font-body text-body-sm text-ink outline-none transition-colors duration-200 " +
  "hover:border-hairline-strong focus:border-primary focus:ring-1 focus:ring-primary/30 md:w-50 lg:w-35";

function FormRow({ label, required, children }: FormRowParam) {
  return (
    <div className="border-hairline flex items-center gap-4 border-b py-2">
      <span className="text-body-sm text-muted shrink-0">
        {required && <span className="text-danger ml-0.5">*</span>}
        {label}
      </span>
      <div className="flex flex-1 justify-end">{children}</div>
    </div>
  );
}

export default function IssueForm({
  issueId,
  defaultValues,
  onSubmit,
  onDelete,
  submitLabel,
  children,
  projectId,
  boardId,
  preloadedUsers,
  preloadedSprints,
  preloadedTeams,
}: IssueFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { isDirty, isSubmitting },
  } = useForm<IssueFormVal>({ defaultValues });

  const issueType = useWatch({ control, name: "issueType" });
  const parentId = useWatch({ control, name: "parentId" });
  const allowedTypes = ParentRules[issueType] ?? [];
  const isDisabled = allowedTypes.length === 0;
  const users = preloadedUsers;
  const sprints = preloadedSprints;
  const teams = preloadedTeams;
  const { data: parentOptions } = useParentIssueOptions(projectId, boardId, allowedTypes);

  const withParent = issueType === "Subtask" && !!parentId;
  const parentSprintId = parentOptions?.find((p) => p.id === parentId)?.sprintId ?? null;

  function handleFormSubmit(data: IssueFormVal) {
    onSubmit(withParent ? { ...data, sprintId: parentSprintId } : data);
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="mt-10 flex flex-col gap-10 lg:flex-row">
        <div className="min-w-0 flex-2">
          <div>
            <input
              {...register("title")}
              placeholder="Title"
              className="font-display text-display-sm text-ink placeholder-muted w-full border-none bg-transparent p-0 outline-none focus:ring-0"
            />
          </div>

          <div className="mt-6">
            <h2 className="font-body text-title-sm text-ink mb-2 font-medium">Description:</h2>
            <textarea
              {...register("description")}
              rows={5}
              placeholder="Add a description"
              className="font-body text-body-md text-body placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary w-full resize-none rounded-md border px-3 py-3 transition-colors duration-200 outline-none"
            />
          </div>

          {children}
        </div>

        <div className="flex-1 lg:max-w-72">
          <div className="details border-hairline bg-surface-card rounded-lg border p-5">
            <h2 className="font-body text-title-sm text-ink mb-1 font-medium">Details</h2>
            <FormRow label="Assignee">
              <select {...register("assigneeId", nullableNumber)} className={FormDesign}>
                <option value={""}>Unassigned</option>
                {users?.map((user) => (
                  <option key={user.id} value={user.userId}>
                    {user.displayName}
                  </option>
                ))}
              </select>
            </FormRow>

            <FormRow label="Reporter">
              <select {...register("reporterId", nullableNumber)} className={FormDesign}>
                <option value={""}>Unassigned</option>
                {users?.map((user) => (
                  <option key={user.id} value={user.userId}>
                    {user.displayName}
                  </option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Labels">
              <select {...register("issueType")} className={FormDesign}>
                <option value="">None</option>
                <option value="Epic">Epic</option>
                <option value="Story">Story</option>
                <option value="Task">Task</option>
                <option value="Bug">Bug</option>
                <option value="Subtask">Subtask</option>
              </select>
            </FormRow>

            <FormRow label="Priority">
              <select {...register("priority")} className={FormDesign}>
                <option value="">None</option>
                <option value="Lowest">Lowest</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Highest">Highest</option>
              </select>
            </FormRow>

            <FormRow label="Status">
              <select {...register("status")} className={FormDesign}>
                <option value="Todo">Todo</option>
                <option value="InProgress">In Progress</option>
                <option value="InReview">In Review</option>
                <option value="Done">Done</option>
              </select>
            </FormRow>

            <FormRow label="Parent">
              <select {...register("parentId", nullableNumber)} disabled={isDisabled} className={FormDesign}>
                <option value="">{isDisabled ? "N/A" : "None"}</option>
                {parentOptions?.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.issueKey} — {p.title}
                  </option>
                ))}
              </select>
            </FormRow>

            <FormRow label="Team">
              <select {...register("teamId", nullableNumber)} className={FormDesign}>
                <option value={""}>Unassigned</option>
                {teams?.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </FormRow>

            <FormRow label="Points">
              <input type="number" {...register("storyPoints", { valueAsNumber: true })} className={FormDesign} />
            </FormRow>

            <FormRow label="Sprint">
              <select
                {...register("sprintId", nullableNumber)}
                disabled={withParent}
                value={withParent ? (parentSprintId ?? "") : undefined}
                className={FormDesign}
              >
                <option value="">Unassigned</option>
                {sprints
                  ?.filter((s) => s.state != "close")
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
              </select>
            </FormRow>

            <FormRow label="Start date">
              <input type="date" {...register("startDate")} className={FormDesign} />
            </FormRow>

            <FormRow label="Due date">
              <input type="date" {...register("dueDate")} className={FormDesign} />
            </FormRow>
          </div>
        </div>
      </div>

      <div className={`mt-6 flex gap-5 ${issueId !== undefined && onDelete !== undefined ? "justify-between" : "justify-end"}`}>
        {issueId !== undefined && onDelete !== undefined && (
          <button
            type="button"
            onClick={() => onDelete(issueId, defaultValues.title)}
            className="border-hairline text-muted hover:bg-canvas-soft hover:text-semantic-error hover:border-semantic-error flex items-center justify-center gap-3 rounded-md border p-2 transition-normal hover:-translate-y-px"
          >
            <Trash size={16} /> Delete Issue
          </button>
        )}

        <button
          type="submit"
          disabled={!isDirty || isSubmitting}
          className="btn-primary hover:bg-primary/90 rounded-mb rounded px-4 py-2 transition-all duration-200 hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
