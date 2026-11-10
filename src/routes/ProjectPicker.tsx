import { Link } from "react-router";
import { useDeleteProject, useProjects } from "../hooks/useProjectQueries";
import { useState } from "react";
import { Pencil, Plus, Trash } from "lucide-react";
import ProjectFormModal from "../components/Projects/ProjectForm";

const iconBtn =
  "border-hairline text-muted hover:bg-canvas-soft transition-normal shrink-0 rounded-md border p-2.5 hover:-translate-y-px sm:p-2";

export default function ProjectPicker() {
  const { data: projects, isLoading, error } = useProjects();
  const deleteProject = useDeleteProject();
  const [openCreate, setOpenCreate] = useState(false);
  const [editingProject, setEditingProject] = useState<number | null>(null);

  function handleDelete(id: number) {
    if (id === undefined) return;
    if (!window.confirm(`Delete project ${id}? This can't be undone`)) return;
    deleteProject.mutate(id);
  }

  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-10 sm:py-6 md:px-4">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
        <h1 className="text-display-md font-bold">Your projects</h1>

        <button
          type="button"
          onClick={() => setOpenCreate(true)}
          className="btn-secondary flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-px hover:opacity-90"
        >
          <Plus size={16} /> Create project
        </button>
      </div>

      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load projects.</p>}

      <div className="flex flex-col gap-3">
        {projects?.map((project) => {
          const firstBoard = project.boards[0];
          const isAdmin = project.role === "Admin";

          return (
            <div
              key={project.id}
              className="border-hairline md: flex items-center justify-between gap-4 rounded-md border p-4 md:gap-3 md:p-3"
            >
              <div className="min-w-0">
                <p className="font-medium">{project.name}</p>
                {firstBoard ? (
                  <Link to={`/project/${project.id}/board`} className="text-primary text-body-sm">
                    Open board →
                  </Link>
                ) : isAdmin ? (
                  <Link to={`/project/${project.id}/board`} className="text-primary text-body-sm">
                    Create the first board →
                  </Link>
                ) : (
                  <p className="text-muted text-body-sm">No boards yet.</p>
                )}
              </div>

              {isAdmin && (
                <div className="flex shrink-0 gap-4 md:gap-2">
                  <button
                    type="button"
                    aria-label={`Edit ${project.name}`}
                    onClick={() => setEditingProject(project.id)}
                    className={`${iconBtn} hover:text-ink`}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(project.id)}
                    disabled={deleteProject.isPending}
                    className={`${iconBtn} hover:text-semantic-error`}
                  >
                    <Trash size={16} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {openCreate && <ProjectFormModal onClose={() => setOpenCreate(false)} />}
      {editingProject !== null && <ProjectFormModal projectId={editingProject} onClose={() => setEditingProject(null)} />}
    </section>
  );
}
