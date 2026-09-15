import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { routes } from "./routes";

// Router with v7 future flags to suppress deprecation warnings
const router = createBrowserRouter(routes, { future: { v7_relativeSplatPath: true } });

const App = () => (
  <TooltipProvider>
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
);

export default App;
