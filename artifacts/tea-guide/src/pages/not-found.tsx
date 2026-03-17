import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background px-6">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary/10 rounded-full">
            <Leaf className="w-12 h-12 text-primary opacity-50" />
          </div>
        </div>
        <h1 className="font-display text-6xl font-bold text-foreground mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 text-balance">
          The page you're looking for seems to have steeped too long and faded away. Let's get you back to a fresh cup.
        </p>
        <Link href="/" className="inline-block">
          <Button size="lg" className="rounded-full px-8 hover-elevate active-elevate-2 font-medium">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
