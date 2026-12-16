import { useEffect, useRef } from "react";
import { getSession } from "@/lib/session";
import type { User, Workspace } from "@/types";

/**
 * Keeps Pendo in sync with the auth state. Identifies the signed-in visitor (and their
 * active workspace as the account) after sign-in, sign-up, session restore, and profile
 * or workspace edits. Clears the Pendo session on sign-out so the next visitor starts
 * anonymous.
 */
export function usePendoIdentity(user: User | null, workspace: Workspace | null): void {
  const identifiedVisitorId = useRef<string | null>(null);

  useEffect(() => {
    if (!user) {
      if (identifiedVisitorId.current) {
        identifiedVisitorId.current = null;
        pendo.clearSession?.();
      }
      return;
    }

    identifiedVisitorId.current = user.id;
    pendo.identify({
      visitor: {
        id: user.id,
        full_name: user.displayName,
        username: user.username,
        displayName: user.displayName,
        createdAt: user.createdAt,
        workspaceId: getSession()?.workspaceId ?? "",
      },
      ...(workspace && {
        account: {
          id: workspace.id,
          name: workspace.name,
          currency: workspace.currency,
          locale: workspace.locale,
          createdAt: workspace.createdAt,
        },
      }),
    });
  }, [user, workspace]);
}
