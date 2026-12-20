import Link from "next/link";
import modules from "./SiteHeader.module.scss";
import Image from "next/image";
import blahaj from "./blahaj.gif";

import { Li, Ul } from "../../atoms/List/List";

const SiteHeader = () => {
  return (
    <div role="heading" className={modules.header}>
      <Link href="/">
        <div className={modules.logo}>
          <span className="visibly-hidden" aria-hidden>
            Leondro Lio - beware of sharks!
          </span>
          <Image src={blahaj} alt="A photograph of the blue IKEA shark" />
        </div>
      </Link>
      <div className={modules.aside}>
        <div className={modules.links}>
          <Ul className={modules.linksList}>
            <Li noListStyle>
              <Link href="/" className={modules.linksItem}>
                Home
              </Link>
            </Li>
            <Li noListStyle>
              <Link
                href="https://github.com/7coil"
                target="_blank"
                className={modules.linksItem}
              >
                GitHub
              </Link>
            </Li>
            <Li noListStyle>
              <Link
                href="https://www.linkedin.com/in/leondro/"
                target="_blank"
                className={modules.linksItem}
              >
                LinkedIn
              </Link>
            </Li>
            <Li noListStyle>
              <Link
                href="https://leondrolio-my.sharepoint.com/personal/leondro_lio_family/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fleondro%5Flio%5Ffamily%2FDocuments%2FCV%2FLeondro%20Lio%20CV%2Epdf&parent=%2Fpersonal%2Fleondro%5Flio%5Ffamily%2FDocuments%2FCV&ga=1"
                target="_blank"
                className={modules.linksItem}
              >
                CV
              </Link>
            </Li>
          </Ul>
        </div>
        <div className={modules.wordmark}>
          <span>leondrolio.com</span>
        </div>
      </div>
      <div className="clear"></div>
    </div>
  );
};

export { SiteHeader };
