import { act, type ReactElement } from "react";
import { render, type RenderResult } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { vi } from "vitest";
import { TooltipProvider } from "@/components/ui/tooltip";
import { routes } from "@/routes";

export function renderWithRouter(
  ui: ReactElement,
  { route = "/" }: { route?: string } = {},
): RenderResult {
  const router = createMemoryRouter([{ path: "*", element: ui }], {
    initialEntries: [route],
  });
  return render(<RouterProvider router={router} />);
}

// Index gates its whole tree behind SplashScreen, which runs a 2000 ms
// setInterval followed by 300 ms and 800 ms setTimeouts before calling
// onComplete. Fake timers must be installed BEFORE render so all of those are
// captured, then 3200 ms is enough to flush the entire sequence.
export async function skipSplash(): Promise<void> {
  await act(async () => {
    vi.advanceTimersByTime(3200);
  });
}

export type AppRenderResult = RenderResult & {
  router: ReturnType<typeof createMemoryRouter>;
};

export async function renderApp(
  { route = "/" }: { route?: string } = {},
): Promise<AppRenderResult> {
  vi.useFakeTimers();
  const router = createMemoryRouter(routes, { initialEntries: [route] });
  const result = render(
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <TooltipProvider>
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>,
  );
  await skipSplash();
  vi.useRealTimers();
  return { ...result, router };
}
