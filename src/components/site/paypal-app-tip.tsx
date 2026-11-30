import { Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Note under every "Give with PayPal" button on touch devices (phones and
 * tablets, any size). The PayPal app opens to its home screen instead of
 * our charity's donate page, so donors who open the app lose the page.
 * Hidden on computers with a mouse or trackpad (pointer: fine).
 */
export function PaypalAppTip({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-[13px] leading-snug text-zinc-600 pointer-fine:hidden",
        className,
      )}
    >
      <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>
        On a phone or tablet? Stay in your browser. The PayPal app
        won&rsquo;t open our donate page.
      </span>
    </p>
  );
}
