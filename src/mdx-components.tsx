import type { MDXComponents } from "mdx/types";
import Image, { ImageProps } from "next/image";
import { Message } from "./components/(2026)/atoms/Message/Message";

const components: MDXComponents = {
  Message: (props) => {
    return <Message {...props} />;
  },
  NextImage: (props: ImageProps) => {
    return <Image {...props} />;
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
