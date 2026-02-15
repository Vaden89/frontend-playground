import { Link } from "@tanstack/react-router";
import { ArrowRight, LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface ShowcaseCardProps {
  title: string;
  description: string;
  to: string;
  icon: LucideIcon;
  preview: ReactNode;
  gradient: string;
}

export function ShowcaseCard({
  title,
  description,
  to,
  icon: Icon,
  preview,
  gradient,
}: ShowcaseCardProps) {
  return (
    <Link
      to={to}
      className="group block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-indigo-200 hover:-translate-y-1"
    >
      {/* Preview Area */}
      <div className={`h-48 sm:h-64 ${gradient} overflow-hidden`}>
        <div className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity">
          {preview}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
              <Icon className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
              {title}
            </h3>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
        </div>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}
