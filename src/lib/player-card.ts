export type PlayerCardProfilePayload = {
  displayName?: string;
  avatarUrl?: string | null;
  position?: string | null;
  level?: number | null;
  age?: number | null;
  heightCm?: number | null;
  weightKg?: number | null;
  preferredFoot?: string | null;
  skills?: string[] | null;
};

export function getStoredUserId() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("userId");
}

export async function updatePlayerProfile(
  payload: PlayerCardProfilePayload
) {
  if (typeof window === "undefined") return;
  const userId = getStoredUserId();
  if (!userId) return;

  const token = window.localStorage.getItem("authToken");

  await fetch(`/api/profile/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(payload),
  }).catch(() => null);
}