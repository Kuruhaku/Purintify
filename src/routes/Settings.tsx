import ProfileSettings from "../components/Profile/ProfileSetting";
import { useAuth } from "../hooks/useAuth";

export default function Settings() {
  const { user } = useAuth();

  if (!user) return null;

  function handleSave(data: { username: string; displayName: string; avatarColor: string }) {
    // updateProfile.mutate(data);
    console.log(data);
  }

  return (
    <ProfileSettings
      currentUser={{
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
