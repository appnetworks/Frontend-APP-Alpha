import Link from "next/link";
import { cn } from "@/lib/utils";
import { SidebarGroup } from "@/components/ui/sidebar";

interface HelperItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavHelpersProps {
  items: HelperItem[];
  className?: string;
}

export function NavHelpers({ items, className }: NavHelpersProps) {
  return (
    <SidebarGroup className={cn("space-y-1", className)}>
      <div className={cn("space-y-1 border-t border-gray-200 pt-4 dark:border-gray-700", className)}>
        <div className="space-y-1">
          {items.map((item) => (
            <Link
              key={item.title}
              href={item.url}
              className={cn("flex items-center px-3 py-2 text-sm font-medium rounded-md", "text-gray-700 hover:bg-gray-100 hover:text-gray-900", "dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white")}
            >
              <item.icon className="flex-shrink-0 w-5 h-5 mr-3" />
              <span className="flex-1">{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </SidebarGroup>
  );
}
