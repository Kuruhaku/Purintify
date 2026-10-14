import { useForm } from "react-hook-form";
import type { ProjectDetail, ProjectFormVal } from "../../types/Index";
import { useUpdateProject, useCreateProject, useSpecificProject } from "../../hooks/useProjectQueries";
import { X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

interface ProjectFormModalProps {
  projectId?: number;
  onClose: () => void;
}

interface ProjectFormProps {
  project?: ProjectDetail;
  leadId: number;
  onClose: () => void;
}

const ProjectTypeOptions = ["Scrum", "Sprint"];

const labelClass = "text-body-sm text-ink mb-1.5 block font-medium";
const inputClass =
  "font-body text-body-sm text-ink placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong " +
  "focus:border-primary w-full rounded-md border p-2 outline-none transition-colors duration-200 " +
  "read-only:cursor-not-allowed read-only:opacity-60";

// Maybe make this its own component?
function ProjectForm({ project, leadId, onClose }: ProjectFormProps) {
  const isEdit = project !== undefined;
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  console.log(updateProject);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<ProjectFormVal>({
    defaultValues: project
      ? {
          projectKey: project.projectKey,
          name: project.name,
          description: project.description ?? "",
          projectType: project.projectType,
          leadId: project.leadId,
        }
      : { projectKey: "", name: "", description: "", projectType: ProjectTypeOptions[0], leadId },
  });

  const isPending = createProject.isPending || updateProject.isPending;
  const error = createProject.error ?? updateProject.error;

  function onSubmit(data: ProjectFormVal) {
    if (project) {
      updateProject.mutate(
        {
          projectId: project.id,
          data: { name: data.name.trim(), description: data.description, projectType: data.projectType },
        },
        { onSuccess: onClose },
      );
      return;
    }

    createProject.mutate(
      { ...data, projectKey: data.projectKey.trim().toUpperCase(), name: data.name.trim() },
      { onSuccess: onClose },
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mt-6 flex flex-col gap-5">
        <div>
          <label htmlFor="projectName" className={labelClass}>
            Name
          </label>
          <input
            id="projectName"
            type="text"
            placeholder="Purintify"
            {...register("name", { required: "Name is required", validate: (v) => v.trim.length > 0 || "Name is required" })}
            className={inputClass}
          />
          {errors.name && <p className="text-semantic-error text-body-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="projectKey" className={labelClass}>
            Key
          </label>
          <input
            id="projectKey"
            typeof="text"
            placeholder="PUR"
            readOnly={isEdit}
            {...register(
              "projectKey",
              isEdit
                ? {}
                : {
                    required: "Key is required",
                    pattern: {
                      value: /^[A-Za-z][A-Za-z0-9]{1,9}$/,
                      message: "2–10 characters, letters and numbers only, starting with a letter",
                    },
                  },
            )}
            className={`${inputClass} uppercase`}
          />

          <p className="text-muted text-body-sm mt-1">
            {isEdit ? "They key can't be change after creation." : "Prefix for issue keys, e.g. PUR-12."}
          </p>
          {errors.projectKey && <p className="text-semantic-error text-body-sm mt-1">{errors.projectKey.message}</p>}
        </div>

        <div>
          <label htmlFor="projectType" className={labelClass}>
            Type
          </label>
          <select id="projectType" {...register("projectType")} className={inputClass}>
            {ProjectTypeOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="projectDescription" className={labelClass}>
            Description
          </label>

          <textarea
            id="projectDescription"
            rows={3}
            {...register("description")}
            placeholder="What is this project about?"
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>
      {error && <p className="text-semantic-error text-body-sm mt-4">{error.message}</p>}

      <div className="mt-8 flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="border-hairline text-ink hover:bg-canvas-soft text-body-sm rounded-md border px-4 py-2 font-medium transition-normal hover:-translate-y-px"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isPending || (isEdit && !isDirty)}
          className="bg-primary text-body-sm rounded-md px-4 py-2 font-medium text-white transition-normal hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {isPending ? "Saving..." : isEdit ? "Saving changes" : "Create Project"}
        </button>
      </div>
    </form>
  );
}

export default function ProjectFormModal({ projectId, onClose }: ProjectFormModalProps) {
  const isEdit = projectId !== undefined;
  const { user } = useAuth();
  const { data: project, isLoading } = useSpecificProject(projectId);
  console.log(projectId);
  console.log(project);

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-canvas border-hairline w-full max-w-200 rounded-lg border p-8">
        <div className="flex items-start justify-between">
          <h2 className="font-display text-display-sm text-ink font-semibold">{isEdit ? "Edit Project" : "Create Project"}</h2>
          <button
            type="button"
            onClick={onClose}
            className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
          >
            <X size={16} />
          </button>
        </div>

        {isEdit && isLoading && <p className="text-muted text-body-sm mt-6">Loading…</p>}
        {isEdit && !isLoading && !project && <p className="text-muted text-body-sm mt-6">Project not found.</p>}
        {(!isEdit || project) && user && <ProjectForm project={project ?? undefined} leadId={user.id} onClose={onClose} />}
      </div>
    </div>
  );
}
