import React from "react";
import ButtonLink from "./buttons/ButtonLink";
import Icon from "./Icon";

type Column = {
  id: string;
  header?: string;
  subHeader: string | React.ReactNode;
  btnMsg?: string;
  link?: string;
};

type Props = {
  columns: Column[];
};

const Columns = ({ columns }: Props) => {
  return (
    <ul className="flex flex-col md:flex-row flex-wrap justify-center gap-8">
      {columns.map(({ id, header, subHeader, btnMsg, link }) => (
        <li
          key={id}
          className="border border-gray-primary border-t-4 border-t-accent p-10 flex-1 bg-white flex flex-col"
        >
          {header && (
            <h3 className="font-extrabold text-lg-plus leading-none mb-8">
              {header}
            </h3>
          )}

          <div className="">{subHeader}</div>

          {btnMsg && link && (
            <ButtonLink target="_blank" link={link} variant="underline">
              {btnMsg}
              <Icon icon="arrow" size={15} className="bg-accent -rotate-90" />
            </ButtonLink>
          )}
        </li>
      ))}
    </ul>
  );
};

export default Columns;
