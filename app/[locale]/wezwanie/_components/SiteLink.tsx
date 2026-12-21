"use client";
import Button from "@/components/shared/buttons/Button";
import { useWageLanguage } from "@/context/WageLanguageContext";
import { useCopyText } from "@/hooks/useCopyText";
import { useRef } from "react";

const SiteLink = () => {
  const { translations } = useWageLanguage();
  const { title, header, description, copyLink, copied } =
    translations.copyLinkSection;

  const linkRef = useRef(null);
  const { isCopied, handleCopyText } = useCopyText(linkRef);
  const currentUrl = window.location.href;

  return (
    <div className="text-white">
      <div className="mr-auto md:w-2/3">
        {" "}
        <h2 className="text-xl mb-10">{header}</h2>
        <p className="text-gray-light">{description}</p>
        <p className="text-gray-light" ref={linkRef}>
          {currentUrl}
        </p>
      </div>

      <Button variant="primary" onClickAction={handleCopyText}>
        {isCopied ? copied : copyLink}
      </Button>
    </div>
  );
};

export default SiteLink;
