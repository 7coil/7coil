import { Metadata } from "next";
import Image from "next/image";

import stephiroth from "./stephiroth.gif";
import Link from "next/link";

const Home = () => {
  return (
    <div>
      <h1>Homepage</h1>
      <p>Hello {":)"}</p>
      <p>
        I am a web developer based in the United Kingdom with experience in
        ReactJS, and an unhealthy obsession with older technology.
      </p>

      <h2>My Friends</h2>
      <Link href="https://stephanie-flower.github.io/">
        <Image alt="stephiroth" src={stephiroth} />
      </Link>
    </div>
  );
};

export const metadata: Metadata = {};

export default Home;
