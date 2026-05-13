import { useEffect, useState } from "react";
import { Leaf } from "lucide-react";

interface Props {
  whatsappNumber?: string; // E.164 without '+'
  message?: string;
}

export function FloatingActions({
  whatsappNumber = "919999999999",
  message = "Hi Red Acres, I'd like to know more about your red sandalwood farmland ventures.",
}: Props) {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const total = h.scrollHeight - h.clientHeight;
      const p = total > 0 ? Math.min(1, scrolled / total) : 0;
      setProgress(p);
      setShow(scrolled > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  // Circle progress ring
  const R = 28;
  const C = 2 * Math.PI * R;

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed right-5 bottom-5 z-[60] flex flex-col items-end gap-3">
      {/* WhatsApp */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_10px_30px_-8px_rgba(16,94,42,0.55)] transition-transform duration-300 hover:scale-110"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #25D366 0%, #128C7E 80%)",
        }}
      >
        <span className="absolute inset-0 rounded-full ring-2 ring-white/30" />
        <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/40" />
        <svg
          viewBox="0 0 32 32"
          className="relative h-7 w-7 text-white"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.187-.43.315-.86.315-1.318-.015-.115-.36-.272-.66-.43-.575-.286-1.69-.71-1.917-.93Zm-2.18 9.43h-.014a11.62 11.62 0 0 1-5.928-1.62l-.42-.252-4.404 1.16 1.18-4.295-.273-.43A11.602 11.602 0 0 1 5 16.026C5 9.6 10.243 4.358 16.93 4.358a11.55 11.55 0 0 1 8.222 3.405A11.553 11.553 0 0 1 28.56 16c0 6.43-5.243 11.658-11.63 11.658m9.91-21.59a13.795 13.795 0 0 0-9.91-4.105C9.106 1.04 2.83 7.317 2.83 15.026c0 2.464.645 4.87 1.876 6.99L2.7 30l8.166-2.135a14.04 14.04 0 0 0 6.694 1.704h.007c7.694 0 13.97-6.276 13.97-13.985a13.84 13.84 0 0 0-4.092-9.94" />
        </svg>
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-foreground/90 px-3 py-1.5 text-xs font-medium text-background opacity-0 shadow-md backdrop-blur transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>

      {/* Scroll to top — leaf inside a growing tree ring */}
      <button
        type="button"
        onClick={scrollTop}
        aria-label="Scroll to top"
        className={`group relative flex h-14 w-14 items-center justify-center rounded-full transition-all duration-500 ${
          show
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 30% 25%, oklch(0.86 0.12 130) 0%, oklch(0.55 0.16 145) 70%, oklch(0.34 0.09 50) 100%)",
          boxShadow:
            "0 10px 28px -10px rgba(40,80,30,0.55), inset 0 1px 0 rgba(255,255,255,0.35)",
        }}
      >
        {/* progress ring */}
        <svg
          className="absolute inset-0 -rotate-90"
          viewBox="0 0 64 64"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r={R}
            fill="none"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="3"
          />
          <circle
            cx="32"
            cy="32"
            r={R}
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            style={{ transition: "stroke-dashoffset 120ms linear" }}
          />
        </svg>
        <Leaf
          className="relative h-6 w-6 text-white drop-shadow transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-12deg]"
          strokeWidth={2.2}
        />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-foreground/90 px-3 py-1.5 text-xs font-medium text-background opacity-0 shadow-md backdrop-blur transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
          Back to top
        </span>
      </button>
    </div>
  );
}
