"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Menu, Presentation, X } from "lucide-react";
import useGlobalStore from "../../../Store/Store";
import { useNavigation } from "./NavigationProvider";

const navTarget = "flex min-h-6 min-w-6 items-center text-[14px] leading-snug";
const subNavTarget = "flex min-h-6 min-w-6 items-center text-[12.5px] leading-snug";
function linkStyle(active) {
  return active
    ? "font-medium text-neutral-900"
    : "font-normal text-neutral-500 hover:text-neutral-900 focus-visible:text-neutral-900 transition-colors";
}

function SeriesLinks({ id, label, prefix, items, expanded, pathname, onToggle }) {
  return (
    <div>
      <button
        type="button"
        aria-controls={id}
        aria-expanded={expanded}
        className={`${navTarget} ${linkStyle(pathname.startsWith(prefix + "/"))} text-left cursor-pointer`}
        onClick={onToggle}
      >
        {label}
      </button>
      <div id={id} className={`${expanded ? "flex" : "hidden"} mt-1.5 flex-col space-y-1 pl-4`}>
        {items.map(({ slug, title }) => {
          const href = `${prefix}/${encodeURIComponent(slug.current)}`;
          const active = pathname === href || pathname === `${prefix}/${slug.current}`;
          return (
            <Link
              key={slug.current}
              href={href}
              prefetch={false}
              aria-current={active ? "page" : undefined}
              className={`${subNavTarget} ${linkStyle(active)} whitespace-pre-wrap cursor-pointer`}
            >
              <span className="flex items-start gap-1 text-inherit [font-weight:inherit]">
                <span aria-hidden="true" className="shrink-0 text-inherit [font-weight:inherit]">/</span>
                <span className="min-w-0 text-inherit [font-weight:inherit]">{title}</span>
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

export default function Sidebar({ gallery = false, infoLabel, children }) {
  const { projects, commissions } = useNavigation();
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const activeGroup = pathname.startsWith("/project/") ? "projects"
    : pathname.startsWith("/commission/") ? "commissions" : null;
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(activeGroup);
  const { slider, setSlider, info, setInfo } = useGlobalStore();
  const infoStyle = linkStyle(info);

  useEffect(() => {
    setOpen(false);
    setExpandedGroup(activeGroup);
    setInfo(false);
  }, [pathname, activeGroup, setInfo]);

  function toggleGroup(group) {
    setExpandedGroup((current) => current === group ? null : group);
  }

  return (
    <aside className="w-full whitespace-nowrap p-2 lg:relative lg:z-10 lg:flex lg:w-52 lg:shrink-0 lg:flex-col lg:p-0">
      <div className="flex flex-row justify-between w-full lg:shrink-0">
        <Link
          href="/"
          className="hover-underline-animation min-h-6 whitespace-nowrap text-[19px] leading-tight tracking-[-0.02em]"
        >
          <span className="font-semibold text-neutral-950">Inzajeano</span>{" "}
          <span className="font-normal text-neutral-700">Latif</span>
        </Link>
        <button
          type="button"
          className="block lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="sidebar-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X color="#595959" /> : <Menu color="#595959" />}
        </button>
      </div>
      {gallery && (
        <div className="mt-2 flex items-center gap-3 lg:hidden">
          <button
            type="button"
            className="inline-flex h-6 w-6 items-center justify-center"
            aria-label={slider ? "Show image grid" : "Show slideshow"}
            onClick={() => setSlider(!slider)}
          >
            {slider ? <LayoutGrid size={20} color="#595959" /> : <Presentation size={20} color="#595959" />}
          </button>
          {infoLabel && (
            <button
              type="button"
              onClick={() => setInfo(!info)}
              aria-expanded={info}
              className={`${infoStyle} min-h-6 min-w-6 text-sm underline transition-all cursor-pointer duration-500`}
            >
              {infoLabel}
            </button>
          )}
        </div>
      )}
      <div
        id="sidebar-navigation"
        className={`${open ? "flex" : "hidden"} lg:flex flex-col h-full py-5 md:py-5 lg:h-auto lg:min-h-0 lg:overflow-y-auto lg:pt-[21.25px] lg:pb-6`}
      >
        <nav className="flex flex-col space-y-1.5" aria-label="Main navigation">
          <Link
            className={`${navTarget} ${linkStyle(pathname === "/")}`}
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Portfolio
          </Link>
          <SeriesLinks
            id="sidebar-projects"
            label="Projects"
            prefix="/project"
            items={projects}
            expanded={expandedGroup === "projects"}
            pathname={pathname}
            onToggle={() => toggleGroup("projects")}
          />
          <SeriesLinks
            id="sidebar-commissions"
            label="Commissions"
            prefix="/commission"
            items={commissions}
            expanded={expandedGroup === "commissions"}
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
