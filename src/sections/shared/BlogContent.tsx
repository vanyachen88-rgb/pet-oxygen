import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-base leading-relaxed text-text-muted mb-5">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold text-text mt-10 mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-bold text-text mt-8 mb-3">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary-300 pl-4 italic text-text-muted my-6">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-5 space-y-2 text-text-muted mb-5">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-5 space-y-2 text-text-muted mb-5">{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-text">{children}</strong>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary-600 underline hover:text-primary-700"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      const url = urlForImage(value)?.width(1200).url();
      if (!url) return null;
      return (
        <span className="block relative my-8 aspect-[16/9] w-full overflow-hidden rounded-2xl">
          <Image src={url} alt={value?.alt ?? ""} fill className="object-cover" />
        </span>
      );
    },
  },
};

export function BlogContent({ value }: { value: unknown }) {
  return <PortableText value={value as never} components={components} />;
}
