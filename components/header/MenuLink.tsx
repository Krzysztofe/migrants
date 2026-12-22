"use client";

import { usePathname } from "@/i18n/navigation";
import ButtonLink from "../shared/buttons/ButtonLink";

type Props = {
  label: string;
  href: string;
  onClick?: () => void;
};

const MenuLink = ({ label, href, onClick }: Props) => {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div onClick={onClick} className="flex justify-center">
      <ButtonLink
        link={href}
        className={`inline-block relative font-semibold  transition-transform duration-200 !px-2
    ${isActive ? "!text-accent" : " !text-font hover:scale-110"}
  `}
      >
        {label}
      </ButtonLink>
    </div>
  );
};

export default MenuLink;
