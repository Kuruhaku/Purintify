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
      console.log(data);
    } catch (error) {
      console.log(error);
      showToast("Failed to update account.");
    }
  }

  return (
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
  );
}
