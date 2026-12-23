import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const TONES = { midnight: "", volt: "btn-volt", light: "btn-light", line: "btn-line" } as const;

type Props = { tone?: keyof typeof TONES; className?: string; children: React.ReactNode } & (
  | ({ href: string; external?: boolean } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">)
  | ({ href?: undefined; external?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
);

export const Button: React.FC<Props> = ({ tone = "midnight", className, children, ...props }) => {
  const cls = cn("btn", TONES[tone], className);
  if (props.href !== undefined) {
    const { external, href, ...rest } = props;
    if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>{children}</a>;
    return <Link href={href} className={cls} {...rest}>{children}</Link>;
  }
  const { href: _h, external: _e, ...rest } = props;
  void _h; void _e;
  return <button className={cls} {...rest}>{children}</button>;
};
