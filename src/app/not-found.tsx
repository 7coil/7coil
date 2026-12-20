import { SiteLayout } from "@/components/(2026)/templates/SiteLayout/SiteLayout";
import Link from "next/link";

const Home = () => {
  return (
    <SiteLayout>
      <h1>Not Found</h1>
      <p>The page you were looking for was not found.</p>
      <p>
        <Link href="/">Go home</Link>
      </p>
    </SiteLayout>
  );
};

export default Home;
