import { FilePlus2, History } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#", label: "Nueva Solicitud", icon: FilePlus2, active: true },
  { href: "#", label: "Historial", icon: History, active: false },
];

export function AppSidebar() {
  return (
    <aside className="hidden md:block sticky top-10 h-fit">
      <nav>
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`flex items-center gap-4 px-5 py-4 font-semibold text-sm rounded-lg transition-colors duration-300 mb-2 ${
              link.active
                ? "bg-card text-primary shadow-lg border border-accent/20"
                : "text-muted-foreground hover:bg-secondary"
            }`}
          >
            <link.icon className="size-5 stroke-2 text-accent" />
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
