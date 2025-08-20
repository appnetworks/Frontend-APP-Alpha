import { Button } from "@/components/ui/button";
import MenuList from "./menu-list";
import Link from "next/link";

interface MenuMobileProps {
  isOpen: boolean;
}

export default function MenuMobile({ isOpen }: MenuMobileProps) {
  if (!isOpen) return null;

  return (
    <div className="lg:hidden p-2 w-full" id="mobile-menu">
      <div className="pt-4 pb-3 border-t border-gray-200 dark:border-gray-700">
        <MenuList items={[]} isMobile={true} />
      </div>
      <div className="px-2 pt-2 pb-3 space-y-1">
        <Button className="w-full text-center">
          <Link href="/login">Log in</Link>
        </Button>
        <Button className="w-full text-center">
          <Link href="/register">Get started</Link>
        </Button>
      </div>
    </div>
  );
}
