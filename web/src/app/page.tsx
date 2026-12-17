"use client";

import { ClientRedirect } from "@/components/ui/ClientRedirect";

export default function RootPage(): React.ReactElement {
	return <ClientRedirect href="/dashboard/gourmet/location" method="replace" />;
}
