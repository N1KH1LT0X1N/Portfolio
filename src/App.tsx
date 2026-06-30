import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import { CustomCursor } from "@/components/ui/CustomCursor";

// Lazy-load non-critical routes
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));

const LazyFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const queryClient = new QueryClient();

// Router with v7 future flags to suppress deprecation warnings
const router = createBrowserRouter(
  [
    { path: "/", element: <Index /> },
    { path: "/blog", element: <Suspense fallback={<LazyFallback />}><Blog /></Suspense> },
    { path: "/blog/:slug", element: <Suspense fallback={<LazyFallback />}><BlogPost /></Suspense> },
    { path: "*", element: <Suspense fallback={<LazyFallback />}><NotFound /></Suspense> },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  }
);

const App = () => (
  <HelmetProvider>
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
  </HelmetProvider>
);

export default App;
