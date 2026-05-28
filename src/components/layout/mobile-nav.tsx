"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/constants";

const navLinks = [
  { href: "/tools", label: "Tools" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-64 bg-background border-l p-4">
        <div className="flex items-center justify-between mb-6">
          <span className="font-bold text-lg">{APP_NAME}</span>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <Button key={link.href} variant="ghost" className="justify-start" render={<Link href={link.href}>{link.label}</Link>} />
          ))}
          <hr className="my-2" />
          <Button variant="ghost" className="justify-start" render={<Link href="/login">Sign In</Link>} />
          <Button className="justify-start" render={<Link href="/signup">Get Started Free</Link>} />
        </nav>
      </div>
    </div>
  );
}
