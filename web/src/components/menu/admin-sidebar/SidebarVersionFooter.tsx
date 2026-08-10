const APP_VERSION = '0.0.0';

export function SidebarVersionFooter() {
  return (
    <div className="px-2 py-1.5 text-center text-[11px] leading-relaxed text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
      <p>v{APP_VERSION}</p>
      <p>Made by Steven</p>
    </div>
  );
}
