import { useState } from "react";
import type { UserRef, ProjectRole } from "../../types/Index";
import { useDebouncedvalue } from "../../hooks/useDebouncedvalue";
import { useAddMember, useSearchUsers, useTeams } from "../../hooks/useProjectQueries";
import { Search, UserPlus, X } from "lucide-react";

interface AddMemberProps {
  projectId: number;
  onClose: () => void;
}

const RoleOptions: ProjectRole[] = ["Viewer", "Member", "Admin"];

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function AddMemberModal({ projectId, onClose }: AddMemberProps) {
  const [query, setQuery] = useState("");
  const [selectUser, setSelectUser] = useState<UserRef | null>(null);
  const [teamId, setTeamId] = useState<number | "">("");
  const [role, setRole] = useState<ProjectRole>("Member");
  const debouncedQuery = useDebouncedvalue(query, 300);

  const { data: results, isFetching } = useSearchUsers(debouncedQuery);
  const { data: teams } = useTeams();
  const addMember = useAddMember(projectId);

  function handleAdd() {
    if (!selectUser || teamId === "") return;
    addMember.mutate({ userId: selectUser.id, teamId: Number(teamId), role }, { onSuccess: onClose });
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-canvas border-hairline w-full max-w-200 rounded-lg border p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-display-sm text-ink font-semibold">Add member</h2>
          <button
            onClick={onClose}
            className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-body-sm text-muted mb-1.5 block font-medium">Find user</label>

            {!selectUser ? (
              <div className="relative">
                <div className="bg-canvas-soft border-hairline focus-within:border-primary flex items-center gap-2 rounded-md border px-3 py-2 transition-colors duration-200">
                  <Search size={14} className="text-muted shrink-0" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name or email"
                    className="text-ink placeholder-muted w-full bg-transparent text-sm outline-none"
                  />
                </div>

                {debouncedQuery.trim().length >= 2 && (
                  <div className="bg-canvas border-hairline absolute top-full z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-md border shadow-lg">
                    {isFetching && <p className="text-muted px-3 py-2 text-sm">Searching…</p>}
                    {!isFetching && results?.length === 0 && <p className="text-muted px-3 py-2 text-sm">No users found.</p>}
                    {results?.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => {
                          setSelectUser(u);
                          setQuery("");
                        }}
                        className="hover:bg-canvas-soft flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors duration-200"
                      >
                        <div
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                          style={{ backgroundColor: u.avatarColor }}
                        >
                          {initialsOf(u.displayName)}
                        </div>
                        <span className="text-ink">{u.displayName}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-canvas-soft border-hairline flex items-center justify-between rounded-md border px-3 py-2">
                <div className="flex items-center gap-2">
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                    style={{ backgroundColor: selectUser.avatarColor }}
                  >
                    {initialsOf(selectUser.displayName)}
                  </div>
                  <span className="text-ink text-sm">{selectUser.displayName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectUser(null)}
                  className="text-muted hover:text-ink text-xs transition-colors duration-200"
                >
                  Change
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="text-body-sm text-muted mb-1.5 block font-medium">Team</label>
            <select
              value={teamId}
              onChange={(e) => setTeamId(e.target.value === "" ? "" : Number(e.target.value))}
              className="font-body text-body-sm text-ink bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary w-full rounded-md border p-2 transition-colors duration-200 outline-none"
            >
              <option value="">Select a team</option>
              {teams?.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-body-sm text-muted mb-1.5 block font-medium">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as ProjectRole)}
              className="font-body text-body-sm text-ink bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary w-full rounded-md border p-2 transition-colors duration-200 outline-none"
            >
              {RoleOptions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="border-hairline text-ink hover:bg-canvas-soft text-body-sm rounded-md border px-4 py-2 font-medium transition-normal"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!selectUser || teamId === "" || addMember.isPending}
            className="btn-primary text-body-sm flex items-center gap-1.5 rounded-md px-4 py-2 font-medium transition-all duration-200 hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            <UserPlus size={14} />
            {addMember.isPending ? "Adding..." : "Add Member"}
          </button>
        </div>
      </div>
    </div>
  );
}
