import Link from "next/link";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SidebarGroup } from "@/components/ui/sidebar";

interface DocumentItem {
  name: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  items?: {
    title: string;
    url: string;
    icon?: React.ComponentType<{ className?: string }>;
  }[];
}

interface NavDocumentsProps {
  items: DocumentItem[];
  className?: string;
}

export function NavDocuments({ items, className }: NavDocumentsProps) {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (name: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <SidebarGroup className={cn("space-y-1", className)}>
      <div className={cn("space-y-1 border-t border-gray-200 pt-4 dark:border-gray-700", className)}>
        <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400">Documents</h3>
        <div className="mt-2 space-y-1">
          {items.map((item) => (
            <div key={item.name} className="group">
              <div className="flex flex-col">
                <Link
                  href={item.url}
                  className={cn("flex items-center px-3 py-2 text-sm font-medium rounded-md", "text-gray-700 hover:bg-gray-100 hover:text-gray-900", "dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white")}
                  onClick={(e) => {
                    if (item.items) {
                      e.preventDefault();
                      toggleItem(item.name);
                    }
                  }}
                >
                  <item.icon className="flex-shrink-0 w-5 h-5 mr-3" />
                  <span className="flex-1">{item.name}</span>
                  {item.items && <ChevronDown className={cn("w-4 h-4 ml-1 transition-transform duration-200", expandedItems[item.name] ? "rotate-180" : "rotate-0")} />}
                </Link>

                {item.items && expandedItems[item.name] && (
                  <div className="pl-8 mt-1 space-y-1">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.title}
                        href={subItem.url}
                        className={cn("flex items-center px-3 py-2 text-sm font-medium rounded-md", "text-gray-600 hover:bg-gray-100 hover:text-gray-900", "dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200")}
                      >
                        {subItem.icon && <subItem.icon className="flex-shrink-0 w-4 h-4 mr-3" />}
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SidebarGroup>
  );
}
