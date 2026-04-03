import { Link } from "@tanstack/react-router";
import { Code2, Github } from "lucide-react";

export function Navbar() {
  return (
    <nav className="w-full h-18 bg-white flex items-center justify-between px-4 md:px-8 xl:px-16 shrink-0">
      <Link to="/" className="flex items-center gap-2 group">
        <Code2 className="w-6 h-6 text-primary group-hover:text-primary transition-colors" />
        <span className="font-bold text-xl text-gray-900 group-hover:text-primary transition-colors">
          Isaac's Playground
        </span>
      </Link>
      <div className="flex gap-4">
        <a
          href="https://github.com/vaden89"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github className="w-6 h-6" />
        </a>
      </div>
    </nav>
  );
}
