import { Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio-data";

export const NotifyCta = () => {
  return (
    <Button
      asChild
      className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6 py-3 rounded-lg shadow-lg shadow-primary/25 transition-all"
    >
      <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
        <Linkedin className="w-4 h-4 mr-1.5" /> FOLLOW ON LINKEDIN
      </a>
    </Button>
  );
};
