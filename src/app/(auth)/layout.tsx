import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="container py-4">
        <Button variant="ghost" size="sm" render={<Link href="/"><ArrowLeft className="h-4 w-4 mr-1" />Back to Home</Link>} />
      </div>
      {children}
    </div>
  );
}
