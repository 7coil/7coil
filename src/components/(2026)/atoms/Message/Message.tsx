import { ReactNode } from "react";
import info from "./info.gif";
import Image from "next/image";
import modules from "./Message.module.scss";

const Message = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <div className={modules.message}>
      <Image alt="info" className={modules.image} src={info} />
      <h2 className={modules.heading}>{title}</h2>
      {children}
    </div>
  );
};

export { Message };
