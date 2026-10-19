export interface Author {
  displayName: string;
  avatarColor: string;
}

export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function formatTime(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  const today = date.toDateString() === now.toDateString();
  if (today) return `Today at ${time}`;

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "yesterday";

  return `${date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} at ${time}`;
}

export function currentUser(): Author | null {
  try {
    return JSON.parse(localStorage.getItem("user") ?? "null") as { displayName: string; avatarColor: string } | null;
  } catch {
    return null;
  }
}
