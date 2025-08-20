import Link from "next/link";

interface MenuItem {
  name: string;
  href: string;
  current?: boolean;
}

export default function MenuList({ isMobile = false }: { items: MenuItem[]; isMobile?: boolean }) {
  const menuItems: MenuItem[] = [
    { name: "Home", href: "#", current: true },
    { name: "Company", href: "#" },
    { name: "Marketplace", href: "#" },
    { name: "Features", href: "#" },
    { name: "Team", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <ul className={`${isMobile ? "flex flex-col" : "hidden lg:flex lg:flex-row lg:space-x-8"} font-medium`}>
      {menuItems.map((item) => (
        <li key={item.name}>
          <Link
            href={item.href}
            className={`block py-2 px-3 ${
              item.current
                ? "text-white bg-primary-700 lg:bg-transparent lg:text-primary-700 dark:text-white lg:dark:text-primary-500"
                : "text-gray-700 hover:bg-gray-50 lg:hover:bg-transparent lg:hover:text-primary-700 dark:text-gray-400 lg:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent"
            } ${isMobile ? "border-b border-gray-100 dark:border-gray-700" : ""} rounded lg:p-0`}
            aria-current={item.current ? "page" : undefined}
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
