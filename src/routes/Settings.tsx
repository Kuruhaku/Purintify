import ProfileSettings from "../components/Profile/ProfileSetting";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../hooks/useAuth";
import { useEditUser } from "../hooks/useProjectQueries";

export default function Settings() {
  const { user } = useAuth();
  const updateProfile = useEditUser();
  const { showToast } = useToast();

  if (!user) return null;

  async function handleSave(data: { id: number; username: string; displayName: string; avatarColor: string }) {
    try {
      await updateProfile.mutateAsync(data);
      showToast("Update Account successfully.");
    } catch {
      showToast("Failed to update account.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 sm:py-10">
      <ProfileSettings
        currentUser={{
          id: user.id,
          displayName: user.displayName,
          username: user.username,
          email: user.email,
          avatarColor: user.avatarColor,
          initials: user.initials,
        }}

        onSave={handleSave}
      />
    </div>
  );
}
