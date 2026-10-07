import { Trash, X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useProjectsMembers, useRemoveMember, useUpdateMemberRole } from "../../hooks/useProjectQueries";
import type { ProjectRole } from "../../types/Index";

interface EditMembersProps {
  projectId: number;
  onClose: () => void;
}

const RoleOptions: ProjectRole[] = ["Viewer", "Member", "Admin"];

export default function EditMembersModal({ projectId, onClose }: EditMembersProps) {
  const { user } = useAuth();
  const { data: members, isLoading } = useProjectsMembers(projectId);
  const updateRole = useUpdateMemberRole(projectId);
  const removeMember = useRemoveMember(projectId);

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70" onClick={() => onClose}>
      <div
        onClick={(e) => e.stopPropagation}
        className="bg-canvas border-hairline max-h-8/10 w-full max-w-200 overflow-y-auto rounded-lg border p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-display-sm text-ink font-semibold">Manage members</h2>
          <button
            onClick={onClose}
            className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
          >
            <X size={16} />
          </button>
        </div>

        {isLoading && <p className="text-muted text-body-sm">Loading Members...</p>}

        <div className="flex flex-col gap-2">
          {members?.map((m) => {
            const isSelf = m.userId === user?.id;

            return (
              <div key={m.id} className="border-hairline flex items-center justify-between gap-3 rounded-md border px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                    style={{ backgroundColor: m.avatarColor }}
                  >
                    {m.displayName
                      .split(/\s+/)
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-ink truncate text-sm font-medium">
                      {m.displayName} {isSelf && <span className="text-muted font-normal">(You)</span>}
                    </p>
                    <p className="text-muted truncate text-xs">{m.teamName ?? "No team"}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <select
                    value={m.role}
                    onChange={(e) => updateRole.mutate({ userId: m.userId, data: { role: e.target.value as ProjectRole } })}
                    disabled={isSelf || updateRole.isPending}
                    className="font-body text-body-sm text-ink bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary rounded-md border p-1.5 transition-colors duration-200 outline-none disabled:opacity-50"
                  >
                    {RoleOptions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => removeMember.mutate(m.userId)}
                    disabled={isSelf || removeMember.isPending}
                    className="text-muted hover:bg-canvas-soft hover:text-semantic-error rounded-md p-1.5 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Trash size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
