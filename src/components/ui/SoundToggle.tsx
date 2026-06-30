import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/hooks/useSound";
import { cn } from "@/lib/utils";

export const SoundToggle = () => {
  const { toggle, enabled } = useSound();

  return (
    <button
      onClick={toggle}
      className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200",
        enabled
          ? "text-primary bg-primary/10"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
      )}
      aria-label={enabled ? "Mute sounds" : "Enable sounds"}
      title={enabled ? "Mute sounds" : "Enable sounds"}
    >
      {enabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
    </button>
  );
};
