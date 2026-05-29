import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  href?: string;
  label: string;
}

interface Props {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: Props) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
      <Link href="/" className="hover:text-[#C62828] flex items-center gap-1">
        <Home size={12} />
        Home
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight size={12} />
          {item.href ? (
            <Link href={item.href} className="hover:text-[#C62828]">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#1E293B] font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
