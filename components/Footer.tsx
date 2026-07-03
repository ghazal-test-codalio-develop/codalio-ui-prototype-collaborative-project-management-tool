import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
export default function Footer() {
  return (
    <footer className="border-t bg-background px-4 py-6 text-sm text-muted-foreground">
      <Separator className="mb-4" />
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Collaborative PM. Built for clear teamwork.</p>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link to="/settings">Feedback</Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link to="/projects">Projects</Link>
          </Button>
        </div>
      </div>
    </footer>
  )
}