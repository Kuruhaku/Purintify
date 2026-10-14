import { Link } from "react-router";
import { useProjects } from "../hooks/useProjectQueries";
import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import ProjectFormModal from "../components/Projects/ProjectForm";

export default function ProjectPicker() {
  const { data: projects, isLoading, error } = useProjects();
  const [openCreate, setOpenCreate] = useState(false);
  const [editingProject, setEditingProject] = useState<number | null>(null);

  return (
    <section className="mx-auto max-w-2xl py-10">
      <div className="mb-6 flex justify-between">
        <h1 className="text-display-md mb-6 font-bold">Your projects</h1>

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
            <div key={project.id} className="border-hairline flex items-center justify-between gap-4 rounded-md border p-4">
              <div>
                {" "}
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
                <button
                  type="button"
                  aria-label={`Edit ${project.name}`}
                  onClick={() => setEditingProject(project.id)}
                  className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
                >
                  <Pencil size={16} />
                </button>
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
