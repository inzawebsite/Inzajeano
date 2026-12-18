export default function SiteCredit() {
  return (
    <footer className="hidden w-36 shrink-0 flex-col justify-end lg:flex min-[1440px]:w-[264px]">
      <p className="flex flex-col items-end gap-x-1 gap-y-1 whitespace-nowrap text-right text-[11px] leading-none text-neutral-600 min-[1440px]:flex-row min-[1440px]:justify-end">
        <span className="text-inherit">© 2027 Inzajeano Latif</span>
        <span aria-hidden="true" className="hidden text-inherit min-[1440px]:inline">|</span>
        <span className="inline-flex items-end gap-x-1 text-inherit">
          <span className="text-inherit">Designed by</span>
          <a
            href="https://unfixedstudio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="-mt-[13px] inline-flex h-6 min-w-6 items-end text-inherit transition-colors hover:text-black focus-visible:text-black"
          >
            <span className="text-inherit">Unfixed Studio</span>
          </a>
        </span>
      </p>
    </footer>
  );
}
