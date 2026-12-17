"use client";

import { ClientRedirect } from "@/components/ui/ClientRedirect";
import { useMe } from "@/features/auth/useAuth";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { getAccessTokenExpiresAt } from "@/lib/auth/session";

type Props = {
	children: React.ReactNode;
};

export function AuthGuard({ children }: Props): React.ReactElement {
	const hasToken = getAccessTokenExpiresAt() !== null;
	const { isLoading, error, data } = useMe({ enabled: hasToken });

	if (!hasToken || error) {
		return (
			<>
				<ClientRedirect href="/login" method="push" />
				<LoadingSpinner />
			</>
		);
	}
	if (isLoading || !data) return <LoadingSpinner />;

	return <>{children}</>;
}
