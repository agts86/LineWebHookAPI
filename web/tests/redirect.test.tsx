import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import RootPage from "@/app/page";
import { AuthGuard } from "@/lib/auth/AuthGuard";

const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: (): typeof router => router }));
vi.mock("@/lib/auth/session", () => ({ getAccessTokenExpiresAt: (): null => null }));
vi.mock("@/features/auth/useAuth", () => ({
	useMe: (): { isLoading: boolean } => ({ isLoading: false }),
}));

afterEach(() => {
	cleanup();
	vi.clearAllMocks();
});

it("トップページをダッシュボードの履歴で置き換える", () => {
	render(<RootPage />);
	expect(router.replace).toHaveBeenCalledWith("/dashboard/gourmet/location");
	expect(router.push).not.toHaveBeenCalled();
});

it("未認証時は保護された内容を表示せずログイン画面へ遷移する", () => {
	const { queryByText } = render(<AuthGuard>非公開</AuthGuard>);
	expect(queryByText("非公開")).toBeNull();
	expect(router.push).toHaveBeenCalledWith("/login");
	expect(router.replace).not.toHaveBeenCalled();
});
