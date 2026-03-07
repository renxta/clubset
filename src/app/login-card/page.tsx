import { redirect } from "next/navigation";

/**
 * Legacy login-card page — redirects to the main landing page.
 * OAuth errors are now handled directly on the landing page (/).
 */
export default async function LoginCardPage({
  searchParams,
}: {
  searchParams: Promise<{ oauthError?: string }>;
}) {
  const params = await searchParams;

  if (params.oauthError) {
    redirect(`/?oauthError=${encodeURIComponent(params.oauthError)}`);
  }

  redirect("/");
}
