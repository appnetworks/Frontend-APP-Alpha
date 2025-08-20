import Link from "next/link";

export default function FooterCopyright() {
  const currentYear = new Date().getFullYear();

  return (
    <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
      © {currentYear}{" "}
      <Link href="/" className="hover:underline">
        Your Brand™
      </Link>
      . All Rights Reserved.
    </span>
  );
}
