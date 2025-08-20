import Link from "next/link";

interface FooterLinkGroup {
  title: string;
  links: {
    name: string;
    href: string;
  }[];
}

export default function FooterLinks() {
  const linkGroups: FooterLinkGroup[] = [
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "#" },
        { name: "Tutorials", href: "#" },
      ],
    },
    {
      title: "Follow us",
      links: [
        { name: "GitHub", href: "#" },
        { name: "Discord", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms & Conditions", href: "#" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
      {linkGroups.map((group) => (
        <div key={group.title}>
          <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">{group.title}</h2>
          <ul className="text-gray-600 dark:text-gray-400">
            {group.links.map((link) => (
              <li key={link.name} className="mb-4">
                <Link href={link.href} className="hover:underline hover:text-gray-900 dark:hover:text-white transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
