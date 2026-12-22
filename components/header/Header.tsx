import Image from "next/image";
import Link from "next/link";
import LanguageSelect from "./LanguageSelect";
import MenuList from "./MenuList";
import MobileMenu from "./MobileMenu";

const Header = async () => {
  return (
    <header className="sticky top-0 z-20 border-b-6 border-gray-primary bg-bg">
      <div className="container flex items-center justify-between py-4">
        <Link href="/">
          <Image
            src="/images/logo.webp"
            alt="Logo"
            width={150}
            height={100}
            className="mr-4 h-auto w-[5rem]"
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden w-full lg:flex items-center justify-between">
          <MenuList variant="desktop" />{" "}
          {/* <div className="ml-auto">
            <LanguageSelect />
          </div> */}
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
};

export default Header;
