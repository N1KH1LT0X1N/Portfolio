import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

export const NotifyForm = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubscribed(true);
    toast.success("You're on the list! We'll notify you when the first research essay drops.");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        placeholder="engineer@domain.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={subscribed}
        className="flex-1 px-4 py-3 rounded-lg bg-background/80 border border-border/60 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
      />
      <Button
        type="submit"
        disabled={subscribed}
        className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6 py-3 rounded-lg shadow-lg shadow-primary/25 transition-all"
      >
        {subscribed ? (
          <>
            <Check className="w-4 h-4 mr-1.5" /> SUBSCRIBED
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 mr-1.5" /> NOTIFY ME
          </>
        )}
      </Button>
    </form>
  );
};
