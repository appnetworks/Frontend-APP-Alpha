import Link from "next/link";
import Image from "next/image";

export default function LogoBrand() {
  return (
    <div className="md:mb-0">
      <Link href="/" className="flex items-center">
        <Image src="https://flowbite.com/docs/images/logo.svg" className="mr-3 h-8" alt="Company Logo" width={32} height={32} />
        <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Your Brand</span>
      </Link>
    </div>
  );
}
