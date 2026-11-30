import { Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Phone-only note under "Give with PayPal" buttons. The PayPal app opens
 * to its home screen instead of our charity's donate page, so donors who
 * tap PayPal's "Open in app" banner lose the page. Hidden from md up.
 */
export function PaypalAppTip({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-[13px] leading-snug text-zinc-600 md:hidden",
        className,
      )}
    >
      <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>
        Giving from your phone? Stay in your browser. The PayPal app
        won&rsquo;t open our donate page.
      </span>
    </p>
  );
}
