import Sidebar from "../Sidebar/Siderbar";
import GalleryControls from "../Sidebar/GalleryControls";
import SiteCredit from "./SiteCredit";

export default function SiteFrame({ children, swiperRef, slideCount, infoLabel }) {
  const gallery = slideCount !== undefined;

  return (
    <div className="mx-auto flex h-[100svh] w-full flex-col overflow-hidden lg:h-dvh lg:max-w-[2000px] lg:px-10 lg:py-6">
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row lg:gap-8">
        <Sidebar gallery={gallery}>
          {gallery && <GalleryControls swiperRef={swiperRef} slideCount={slideCount} infoLabel={infoLabel} />}
        </Sidebar>
        <main className="relative h-full w-full min-h-0 min-w-0 lg:flex-1 lg:pt-[calc(var(--desktop-sidebar-name-height)_+_6px)]">
          <div className={`h-full min-h-0 min-w-0 lg:relative ${gallery ? "" : "overflow-y-auto p-5 lg:p-0"}`}>
            {children}
          </div>
        </main>
        <SiteCredit />
      </div>
    </div>
  );
}
