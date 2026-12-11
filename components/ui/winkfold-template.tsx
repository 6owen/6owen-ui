"use client";

import { ThemeProvider } from "next-themes";
import SiteNav from "./winkfold-template/components/site-nav";
import { Home } from "./winkfold-template/home";
import { DocsPage, LibraryPage, SponsorPage } from "./winkfold-template/pages";
import { RouteScroll, usePathname } from "./winkfold-template/navigation";
import "./winkfold-template.css";

/** Complete, MIT-licensed Winkfold source port. Mount once on a dedicated route. */
export function WinkfoldTemplate() {
  const page = usePathname();
  return <ThemeProvider attribute="class" storageKey="winkfold-template-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
    <SiteNav />
    <RouteScroll page={page} />
    {page === "/library" ? <LibraryPage /> : page === "/docs" ? <DocsPage /> : page === "/sponsor" ? <SponsorPage /> : <Home />}
  </ThemeProvider>;
}
