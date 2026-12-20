import Link from "next/link";
import { Li, Ul } from "../../atoms/List/List";

const SiteNavigation = () => {
  return (
    <Ul>
      <Li>
        Cool projects
        <Ul>
          <Li>
            <Link href="/projects/openttd/">OpenTTD for LG WebOS</Link>
          </Li>
        </Ul>
      </Li>
    </Ul>
  );
};

export { SiteNavigation };
