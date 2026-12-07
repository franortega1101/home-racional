import { textLinkVariants } from "@racional/ui";

export interface DocumentLinkProps {
  href: string | undefined;
  children: string;
}

export function DocumentLink({ href, children }: DocumentLinkProps) {
  if (!href) return <span>{children}</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={textLinkVariants({ size: "xsmall" })}
    >
      {children}
    </a>
  );
}
