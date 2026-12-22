"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import useGlobalStore from "../../../Store/Store";
import { useNavigation } from "./NavigationProvider";

const navTarget = "flex min-h-6 min-w-6 items-center text-sm leading-snug lg:text-base lg:leading-snug";
const subNavTarget = "flex min-h-6 min-w-6 items-center text-[12.5px] leading-snug lg:text-sm lg:leading-snug";
function linkStyle(active, secondary = false) {
  return active
    ? "font-medium text-neutral-900"
    : `font-normal ${secondary ? "text-neutral-600" : "text-neutral-500"} hover:text-neutral-900 focus-visible:text-neutral-900 transition-colors`;
}

function SeriesLinks({ id, label, prefix, items, expanded, pathname, onToggle }) {
  return (
    <div>
      <button
        type="button"
        aria-controls={id}
        aria-expanded={expanded}
        className={`${navTarget} ${linkStyle(expanded || pathname.startsWith(prefix + "/"))} series-toggle text-left cursor-pointer`}
        onClick={onToggle}
      >
        {label}
        <span aria-hidden="true" className="series-marker" />
      </button>
      <div id={id} className={`series-links ${expanded ? "flex" : "hidden"} mt-1.5 flex-col space-y-1 max-lg:pl-4`}>
        {items.map(({ slug, title }) => {
          const href = `${prefix}/${encodeURIComponent(slug.current)}`;
          const active = pathname === href || pathname === `${prefix}/${slug.current}`;
          return (
            <Link
              key={slug.current}
              href={href}
              prefetch={false}
              aria-current={active ? "page" : undefined}
              className={`${subNavTarget} ${linkStyle(active, true)} whitespace-pre-wrap cursor-pointer`}
            >
              <span className="relative flex items-start gap-1 text-inherit [font-weight:inherit]">
                <span aria-hidden="true" className="shrink-0 text-inherit [font-weight:inherit] lg:absolute lg:-left-3">/</span>
                <span className="min-w-0 text-inherit [font-weight:inherit] lg:text-balance">
                  {title?.replace(/\b(the) (?=\S)/gi, "$1\u00a0")}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

const mainLinks = [
  ["/contact", "Contact"],
  ["/biography", "Biography"],
];

export default function Sidebar({ children, swiperRef }) {
  const { projects, commissions, expanded, toggleGroup } = useNavigation();
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const { setInfo, setSlider } = useGlobalStore();

  useEffect(() => {
    setOpen(false);
    setInfo(false);
  }, [pathname, setInfo]);

  function handleHome(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    setOpen(false);
    setInfo(false);
    setSlider(true);
    // A link to the current route keeps the existing Swiper instance.
    if (pathname === "/") swiperRef?.current?.swiper?.slideTo(0, 0);
  }

  return (
    <aside className="w-full whitespace-nowrap p-2 lg:relative lg:z-10 lg:flex lg:w-52 lg:shrink-0 lg:flex-col lg:p-0">
      <div className="flex w-full items-center justify-between lg:items-stretch lg:shrink-0">
        <Link
          href="/"
          onClick={handleHome}
          className="site-name relative min-h-6 whitespace-nowrap text-[19px] leading-tight tracking-[-0.02em] lg:text-[23px] lg:leading-[26.25px]"
        >
          <span className="font-semibold text-neutral-700 lg:text-neutral-950">Inzajeano</span>{" "}
          <span className="font-normal text-neutral-700">Latif</span>
        </Link>
        <button
          type="button"
          className="inline-flex h-9 w-10 items-center justify-center lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="sidebar-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X color="#595959" /> : <Menu color="#595959" />}
        </button>
      </div>
      <div
        id="sidebar-navigation"
        className={`${open ? "flex" : "hidden"} lg:flex flex-col max-lg:max-h-[45svh] max-lg:overflow-y-auto py-5 md:py-5 lg:h-auto lg:min-h-0 lg:overflow-y-auto lg:-ml-4 lg:pl-4 lg:pt-[21.25px] lg:pb-6`}
      >
        <nav className="flex flex-col space-y-1.5" aria-label="Main navigation">
          <Link
            className={`${navTarget} ${linkStyle(pathname === "/")}`}
            href="/"
            onClick={handleHome}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Portfolio
          </Link>
          <SeriesLinks
            id="sidebar-projects"
            label="Projects"
            prefix="/project"
            items={projects}
            expanded={expanded.projects}
            pathname={pathname}
            onToggle={() => toggleGroup("projects")}
          />
          <SeriesLinks
            id="sidebar-commissions"
            label="Commissions"
            prefix="/commission"
            items={commissions}
            expanded={expanded.commissions}
            pathname={pathname}
            onToggle={() => toggleGroup("commissions")}
          />
          {mainLinks.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`${navTarget} ${linkStyle(pathname === href)} cursor-pointer`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      {children}
    </aside>
  );
}
