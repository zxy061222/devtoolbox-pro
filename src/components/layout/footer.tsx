import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import { Heart } from "lucide-react";

const footerLinks = [
  { href: "/tools", label: "All Tools" },
  { href: "/pricing", label: "Pricing" },
  { href: "/login", label: "Sign In" },
];

export function Footer() {
  return (
    <footer className="border-t py-8 mt-auto">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{APP_NAME}</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
          <nav className="flex items-center gap-4">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="text-center text-xs text-muted-foreground/60">
          <span>Built with <Heart className="inline h-3 w-3 text-red-400" /> by the community. All processing happens locally in your browser — we never see your data.</span>
        </div>
      </div>
    </footer>
  );
}
