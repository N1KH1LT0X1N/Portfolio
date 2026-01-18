import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Index from "./pages/Index";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import { CustomCursor } from "@/components/ui/CustomCursor";

const queryClient = new QueryClient();

// Router with v7 future flags to suppress deprecation warnings
const router = createBrowserRouter(
  [
    { path: "/", element: <Index /> },
    { path: "/blog", element: <Blog /> },
    { path: "/blog/:slug", element: <BlogPost /> },
    { path: "*", element: <NotFound /> },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  }
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      {/* Global Cinematic Effects - Reduced in light mode */}
      <div className="fixed inset-0 pointer-events-none z-[9990] dark:opacity-[0.035] opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="fixed inset-0 pointer-events-none z-[9989]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, hsla(0, 0%, 0%, 0.4) 100%)',
        }}
      />

      {/* Global Custom Cursor */}
      <CustomCursor />

      <RouterProvider router={router} />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
