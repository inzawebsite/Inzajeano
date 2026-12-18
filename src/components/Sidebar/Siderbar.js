"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Menu, Presentation, X } from "lucide-react";
import useGlobalStore from "../../../Store/Store";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";
import { useNavigation } from "./NavigationProvider";

const navTarget = "flex min-h-6 min-w-6 items-center text-xs";
const galleryControl = "inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#595959] transition-colors hover:text-black focus-visible:text-black disabled:cursor-default";

function Chevron({ next = false }) {
  return (
    <svg aria-hidden="true" width="11" height="11" viewBox="0 0 12 12" fill="none" className="text-inherit">
      <path
        d={next ? "M4 1.5 8.5 6 4 10.5" : "M8 1.5 3.5 6 8 10.5"}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-inherit"
      />
    </svg>
  );
}

function GalleryViewIcon({ slider }) {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-inherit">
      <path
        d={slider
          ? "M1.5 1.5h3.5v3.5H1.5z M8 1.5h3.5v3.5H8z M1.5 8h3.5v3.5H1.5z M8 8h3.5v3.5H8z"
          : "M1.5 2.5h10v8h-10z M5.4 4.8 8 6.5 5.4 8.2z"}
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
        className="text-inherit"
      />
    </svg>
  );
}

function linkStyle(active) {
  return active ? "text-black" : "text-[#595959] hover:text-black focus-visible:text-black";
}

function SeriesLinks({ id, label, prefix, items, expanded, pathname, onToggle }) {
  return (
    <>
      <button
        type="button"
        aria-controls={id}
        aria-expanded={expanded}
        className={`${navTarget} ${linkStyle(pathname.startsWith(prefix + "/"))} text-left duration-500 cursor-pointer transition-all`}
        onClick={onToggle}
      >
        {label}
      </button>
      <div id={id} className={`${expanded ? "flex" : "hidden"} gap-0.5 flex-col pl-5`}>
        {items.map(({ slug, title }) => {
          const href = `${prefix}/${encodeURIComponent(slug.current)}`;
          const active = pathname === href || pathname === `${prefix}/${slug.current}`;
          return (
            <Link
              key={slug.current}
              href={href}
              prefetch={false}
              aria-current={active ? "page" : undefined}
              className={`${navTarget} ${linkStyle(active)} duration-500 whitespace-pre-wrap cursor-pointer transition-all`}
            >
              <span className="text-inherit">/ {title}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

const mainLinks = [
  ["/journal", "Journal"],
  ["/contact", "Contact"],
  ["/biography", "Biography"],
];

export default function Sidebar({ swiperRef, slideCount = 0 }) {
  const { projects, commissions } = useNavigation();
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const activeGroup = pathname.startsWith("/project/") ? "projects"
    : pathname.startsWith("/commission/") ? "commissions" : null;
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(activeGroup);
  const { slider, imageNumber, setSlider, info, setInfo } = useGlobalStore();
  const infoLabel = activeGroup === "projects" ? "Project info" : "Commission info";
  const infoStyle = linkStyle(info);
  const currentSlide = Math.min(Math.max(imageNumber, 1), slideCount);

  useEffect(() => {
    setOpen(false);
    setExpandedGroup(activeGroup);
    setInfo(false);
  }, [pathname, activeGroup, setInfo]);

  function toggleGroup(group) {
    setExpandedGroup((current) => current === group ? null : group);
  }

  return (
    <div className="p-2 md:p-2 lg:p-7 lg:pt-[var(--desktop-sidebar-top)] sm:w-screen whitespace-nowrap md:w-screen lg:max-w-[200px]">
      <div className="flex flex-row justify-between w-full">
        <Link href="/" className="text-lg hover-underline-animation whitespace-nowrap !text-[#595959] lg:leading-[var(--desktop-sidebar-name-height)]">
          <span className="font-semibold text-inherit">Inzajeano</span>
          <span className="text-inherit"> Latif</span>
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
      <div className="flex flex-row mt-3 gap-3 items-center lg:hidden">
        <button
          type="button"
          className="cursor-pointer"
          aria-label={slider ? "Show image grid" : "Show slideshow"}
          onClick={() => setSlider(!slider)}
        >
          {slider ? <LayoutGrid size={20} color="#595959" /> : <Presentation size={20} color="#595959" />}
        </button>
        {activeGroup && (
          <button
            type="button"
            onClick={() => setInfo(!info)}
            className={`${infoStyle} text-sm underline transition-all cursor-pointer duration-500`}
          >
            {infoLabel}
          </button>
        )}
      </div>
      <div
        id="sidebar-navigation"
        className={`${open ? "flex" : "hidden"} lg:flex flex-col h-full py-5 md:py-5 lg:pt-10 lg:pb-[var(--desktop-sidebar-nav-bottom)] justify-between`}
      >
        <nav className="flex gap-0.5 flex-col" aria-label="Main navigation">
          <Link
            className={`${navTarget} ${linkStyle(pathname === "/")} duration-500 transition-all`}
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
          <div className="flex-col gap-0.5 flex">
            {mainLinks.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`${navTarget} ${linkStyle(pathname === href)} duration-500 cursor-pointer transition-all`}
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
        {(pathname === "/" || activeGroup) && (
          <div className="hidden w-full flex-col lg:flex">
            <div className="flex items-center justify-between">
              <p className="flex select-none items-center gap-0.5 text-xs">
                <button
                  type="button"
                  aria-label="Previous slide"
                  className={galleryControl}
                  disabled={!slider || slideCount < 2}
                  onClick={() => handlePrev(swiperRef)}
                >
                  <Chevron />
                </button>
                <span className="whitespace-nowrap text-[#595959] tracking-wide tabular-nums">
                  <span
                    className="inline-block text-right text-inherit"
                    style={{ width: `calc(${String(slideCount).length}ch + 0.1em)` }}
                  >
                    {currentSlide}
                  </span>
                  {` of ${slideCount}`}
                </span>
                <button
                  type="button"
                  aria-label="Next slide"
                  className={galleryControl}
                  disabled={!slider || slideCount < 2}
                  onClick={() => handleNext(swiperRef)}
                >
                  <Chevron next />
                </button>
              </p>
              <button
                type="button"
                className={galleryControl}
                aria-label={slider ? "Show image grid" : "Show slideshow"}
                onClick={() => setSlider(!slider)}
              >
                <GalleryViewIcon slider={slider} />
              </button>
            </div>
            {activeGroup && (
              <button
                type="button"
                onClick={() => setInfo(!info)}
                className={`${infoStyle} mt-1 inline-flex min-h-6 min-w-6 items-center text-left text-xs underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black focus-visible:decoration-black`}
              >
                {infoLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
