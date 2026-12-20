import { ReactNode } from "react";
import { SiteFooter } from "../../organisms/SiteFooter/SiteFooter";
import { SiteHeader } from "../../organisms/SiteHeader/SiteHeader";
import { SiteNavigation } from "../../organisms/SiteNavigation/SiteNavigation";
import modules from "./SiteLayout.module.scss";

const SiteLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className={modules.layout}>
      <SiteHeader />
      <div className={modules.main}>
        <div className={modules.navigation} role="navigation">
          <SiteNavigation />
        </div>
        <div className={modules.content}>
          {children}
          <SiteFooter />
        </div>
      </div>
    </div>
  );
};

export { SiteLayout };
