"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

type Props = {
	href: string;
	method: "push" | "replace";
};

export function ClientRedirect({ href, method }: Props): null {
	const router = useRouter();

	useEffect(() => {
		router[method](href);
	}, [router, method, href]);

	return null;
}
