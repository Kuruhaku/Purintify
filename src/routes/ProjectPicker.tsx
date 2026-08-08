import { Link } from "react-router";
import { useProjects } from "../hooks/useProjectQueries";

export default function ProjectPicker() {
  const { data: projects, isLoading, error } = useProjects();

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
        <p>Couldn't load projects.</p>
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return (
      <div className="py-10 text-center">
        <p>No projects yet.</p>
      </div>
    );
  }

  console.log(projects);

  return (
    <section className="mx-auto max-w-2xl py-10">
      <h1 className="text-display-md mb-6 font-bold">Your projects</h1>

      <div className="flex flex-col gap-3">
        {projects.map((project) => {
          const firstBoard = project.boards[0];

          return (
            <div key={project.id} className="border-hairline rounded-md border p-4">
              <p className="font-medium">{project.name}</p>

              {firstBoard ? (
                <Link to={`/project/${project.id}/board/${firstBoard.id}`} className="text-primary text-body-sm">
                  Open board →
                </Link>
              ) : (
                <p className="text-muted text-body-sm">No boards yet.</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
