import LogoBrand from "../brandings/logo-brand";
import FooterCopyright from "./footer-copyright";
import FooterLinks from "./footer-links";
import FooterSocial from "./footer-social";

export default function Footer() {
  return (
    <footer className="p-4 bg-white sm:p-6 dark:bg-gray-800/50 backdrop-blur-md border-t border-gray-200 dark:border-gray-700">
      <div className="mx-auto max-w-screen-xl">
        <div className="md:flex md:justify-between">
          <LogoBrand />
          <FooterLinks />
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <FooterCopyright />
          <FooterSocial />
        </div>
      </div>
    </footer>
  );
}
