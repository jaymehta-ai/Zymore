import Link from "next/link";
import { ZymoreLineLogo } from "@/components/zymore-line-motion";

type SiteHeaderProps = {
  active: "home" | "about" | "publications" | "capabilities" | "blog" | "none";
};

export default function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <header className="site-header reveal">
      <nav className="nav nav-left" aria-label="Primary">
        <Link href="/" data-active={active === "home"}>
          Home
        </Link>
        <Link href="/about" data-active={active === "about"}>
          About Us
        </Link>
        <Link href="/publications" data-active={active === "publications"}>
          Publications
        </Link>
        <Link href="/technical-capabilities" data-active={active === "capabilities"}>
          Capabilities
        </Link>
        <Link href="/blog" data-active={active === "blog"}>
          Blog
        </Link>
      </nav>

      <Link className="brand" href="/" aria-label="Zymore home">
        <ZymoreLineLogo showWordmark />
      </Link>

      <div className="nav-right">
        <Link className="utility-pill" href="/contact">
          Let&apos;s talk <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </header>
  );
}
