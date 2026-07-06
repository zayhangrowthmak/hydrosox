export default function AnnouncementBar() {
  return (
    <div className="relative z-[60] bg-graphite text-paper">
      <div className="mx-auto flex max-w-[78rem] items-center justify-center gap-3 px-6 py-2 text-center text-[13px] font-medium">
        <span>Buy 2, save £5.01</span>
        <span className="hidden h-3 w-px bg-paper/25 sm:inline-block" />
        <span className="hidden text-paper/70 sm:inline">
          Free UK &amp; GCC shipping
        </span>
        <span className="hidden h-3 w-px bg-paper/25 md:inline-block" />
        <span className="hidden text-paper/70 md:inline">
          Certified for masah — verification incoming
        </span>
      </div>
    </div>
  );
}
