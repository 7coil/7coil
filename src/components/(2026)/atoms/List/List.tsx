import classNames from "classnames";
import { ReactNode } from "react";
import modules from "./List.module.scss";

interface ListProps {
  noListStyle?: boolean;
  children: ReactNode;
  className?: string;
}

const Li = ({ children, className, noListStyle }: ListProps) => {
  return (
    <span
      role="listitem"
      className={classNames({ [modules.li]: !noListStyle }, className)}
    >
      {children}
    </span>
  );
};

const Ul = ({ children, className, noListStyle }: ListProps) => {
  return (
    <div
      role="list"
      className={classNames({ [modules.ul]: !noListStyle }, className)}
    >
      {children}
    </div>
  );
};

export { Ul, Li };
