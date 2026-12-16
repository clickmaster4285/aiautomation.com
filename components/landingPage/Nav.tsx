// components/landingPage/Nav.tsx
// Markup only. Menu content: navConfig.ts. Behaviour: useNav.tsx.
//
// SEO and accessibility notes:
// - Desktop panels are always in the server HTML and hidden with CSS (`invisible`), so crawlers see every
//   link while keyboard and screen-reader users only reach the links of an open panel.
// - Each top-level label is a real link to its hub page; the chevron button beside it opens the panel
//   (disclosure pattern: aria-expanded + aria-controls). Escape closes and returns focus to the button.
// - Group headings are <p>, not <h*>, so the menu doesn't add headings to every page's outline.
// - The mobile menu renders only when opened, so links aren't duplicated in the HTML.
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Menu, X, ClipboardCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NAV_CTA, NAV_MENUS, type NavLink, type NavMenu } from './navConfig';
import { useSyncExternalStore } from 'react';
import { useNav } from './useNav';

const PANEL_WIDTH: Record<NavMenu['size'], string> = {
  xl: 'w-[min(1120px,calc(100vw-3rem))]',
  lg: 'w-[min(900px,calc(100vw-3rem))]',
  md: 'w-[min(600px,calc(100vw-3rem))]',
  sm: 'w-[min(380px,calc(100vw-3rem))]',
};
const GRID_COLS: Record<NavMenu['columns'], string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
};

// The desktop panels list about 58 links, each with an icon, on every page. Each icon is drawn once as an
// SVG <symbol> and the links reference it with <use> (same shape, inherits the hover colour), and the
// repeated class lists are named classes (.nav-item, .nav-item-icon, .nav-item-desc in globals.css).
// Together that took about 17 KB of HTML off every page (header 93 KB → 76 KB, measured 7 Dec 2026).
//
// Icons in the panels (the sprite, each link's icon, the panel arrows) are only visible once a panel is
// opened, which needs JavaScript, so they render after hydration instead of in the server HTML. Every
// link and its text stay in the HTML. This keeps the site-wide header from dominating each page's
// text-to-HTML ratio (about 120 pages were under 10% on 7 Dec 2026, mostly from this header).

/** False in the server HTML and during hydration, true after: for markup that only matters once JS runs. */
const noopSubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
const NAV_ICONS: LucideIcon[] = Array.from(
  new Set(NAV_MENUS.flatMap((m) => m.groups.flatMap((g) => g.links.map((l) => l.icon)))).values()
).filter((i): i is LucideIcon => Boolean(i));
const navIconId = (icon: LucideIcon) => `nav-icon-${NAV_ICONS.indexOf(icon)}`;

function NavIconSprite() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        {NAV_ICONS.map((Icon) => (
          <symbol key={navIconId(Icon)} id={navIconId(Icon)} viewBox="0 0 24 24">
            <Icon />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}

/** Path match for aria-current. Fragment links (/about#…) never count as the current page. */
const isCurrent = (pathname: string, href: string) => !href.includes('#') && pathname === href;
const inSection = (pathname: string, menu: NavMenu) =>
  pathname === menu.href ||
  (menu.href !== '/' && pathname.startsWith(`${menu.href}/`)) ||
  menu.groups.some((g) => g.links.some((l) => isCurrent(pathname, l.href)));

function MenuLink({ link, pathname, onNavigate, icons }: { link: NavLink; pathname: string; onNavigate: () => void; icons: boolean }) {
  const Icon = link.icon;
  const current = isCurrent(pathname, link.href);
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={current ? 'page' : undefined}
      className="nav-item group"
    >
      {Icon && icons && (
        <span className="nav-item-icon">
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <use href={`#${navIconId(Icon)}`} />
          </svg>
        </span>
      )}
      <span className="nav-item-text">
        <span className={current ? 'nav-item-title text-brand' : 'nav-item-title'}>
          {link.label}
        </span>
        {link.description && <span className="nav-item-desc">{link.description}</span>}
      </span>
    </Link>
  );
}

function ConsultCard({ onNavigate, icons }: { onNavigate: () => void; icons: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between bg-ink p-6 text-white">
      <div>
        {icons ? <ClipboardCheck className="mb-4 h-6 w-6 text-brand" aria-hidden="true" /> : <span className="mb-4 block h-6 w-6" aria-hidden="true" />}
        <p className="display mb-2 text-2xl leading-tight">
          Not sure where to <span className="display-italic text-brand">start?</span>
        </p>
        <p className="text-sm leading-relaxed text-white/70">
          We map one workflow with you and show what is worth automating first. Free, with no obligation.
        </p>
      </div>
      <Link
        href={NAV_CTA.href}
        onClick={onNavigate}
        data-cta-position="nav-menu"
        className="group mt-6 inline-flex items-center justify-between gap-2 whitespace-nowrap bg-brand px-3.5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-ink"
      >
        {NAV_CTA.label}
        {icons && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
      </Link>
    </div>
  );
}

function DesktopPanel({ menu, open, pathname, onNavigate, icons }: { menu: NavMenu; open: boolean; pathname: string; onNavigate: () => void; icons: boolean }) {
  // Wide panels centre under the header; narrow ones open under their own label.
  const wide = menu.size === 'xl' || menu.size === 'lg';
  const alignRight = menu.id === 'about' || menu.id === 'resources' || menu.id === 'case-studies';
  const position = wide ? 'left-1/2 -translate-x-1/2' : alignRight ? 'right-0' : 'left-0';
  // Don't repeat the hub link in the footer when the panel already lists it (e.g. About ClickMasters).
  const hubListed = menu.groups.some((g) => g.links.some((l) => l.href === menu.href));

  return (
    <div
      id={`nav-panel-${menu.id}`}
      className={`nav-panel ${position} ${PANEL_WIDTH[menu.size]} ${
        open ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-1 opacity-0'
      }`}
    >
      <div className="nav-panel-box">
        <div className="nav-panel-head">
          <p className="text-xs text-muted-foreground">
            <span className="eyebrow mr-2 text-brand">{menu.label}</span>
            {menu.intro}
          </p>
        </div>

        <div className={`grid gap-0 ${menu.feature ? 'grid-cols-[1fr_300px]' : 'grid-cols-1'}`}>
          <div className={`grid ${GRID_COLS[menu.columns]} gap-x-2 gap-y-4 p-4`}>
            {menu.groups.map((group) => {
              const headingId = `nav-${menu.id}-${group.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
              return (
                <div key={group.heading} className="min-w-0">
                  <p id={headingId} className={group.hideHeading ? 'sr-only' : 'nav-group-label'}>
                    {group.href ? (
                      <Link href={group.href} onClick={onNavigate} className="hover:text-brand transition-colors">
                        {group.heading} <span aria-hidden="true">→</span>
                      </Link>
                    ) : (
                      group.heading
                    )}
                  </p>
                  <ul aria-labelledby={headingId} className={group.cols === 2 ? 'grid grid-cols-2 gap-x-2' : undefined}>
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <MenuLink link={link} pathname={pathname} onNavigate={onNavigate} icons={icons} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          {menu.feature && <ConsultCard onNavigate={onNavigate} icons={icons} />}
        </div>

        <div className="nav-panel-foot">
          {!hubListed && (
            <Link href={menu.href} onClick={onNavigate} className="nav-panel-link group">
              {menu.hubLabel}
              {icons && <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
            </Link>
          )}
          {menu.footerLinks?.map((l) => (
            <Link key={l.href} href={l.href} onClick={onNavigate} className="nav-panel-link group">
              {l.label}
              {icons && <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
            </Link>
          ))}
          {!menu.feature && (
            <Link href={NAV_CTA.href} onClick={onNavigate} data-cta-position="nav-menu" className="ml-auto inline-flex items-center gap-1 text-brand hover:underline">
              {NAV_CTA.label}
              {icons && <ArrowRight className="h-3 w-3" aria-hidden="true" />}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Nav() {
  const { pathname, navRef, openMenu, hoverOpen, hoverClose, toggle, closeAll, mobileOpen, setMobileOpen, mobileSection, setMobileSection, scrolled } =
    useNav();
  const hydrated = useHydrated();

  return (
    <header
      ref={navRef}
      className={`fixed left-0 right-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? 'border-b border-border bg-white/95 shadow-lg shadow-black/5 backdrop-blur-xl' : 'border-b border-border/60 bg-white/85 backdrop-blur-md'
      }`}
    >
      {hydrated && <NavIconSprite />}
      <div className="relative mx-auto flex h-20 w-full max-w-[84vw] items-center justify-between gap-6 px-6 xl:max-w-[max(84vw,1264px)] xl:gap-4 xl:px-4 2xl:gap-6 2xl:px-6">
        <Link href="/" className="flex flex-shrink-0 items-center py-2" aria-label="ClickMasters AI automation agency home" onClick={closeAll}>
          <Image src="/images/clickmasters-logo.png" alt="ClickMasters AI Automation" width={180} height={24} className="h-4 w-auto md:h-5 xl:h-4 2xl:h-5" priority />
        </Link>

        {/* ── Desktop ── */}
        <nav aria-label="Main navigation" className="hidden h-full xl:block">
          <ul className="flex h-full items-center gap-3 text-[13px] 2xl:gap-6 2xl:text-sm">
            {NAV_MENUS.map((menu) => {
              const open = openMenu === menu.id;
              const active = inSection(pathname, menu);
              const wide = menu.size === 'xl' || menu.size === 'lg';
              return (
                <li
                  key={menu.id}
                  className={`flex h-full items-center ${wide ? '' : 'relative'}`}
                  onMouseEnter={() => hoverOpen(menu.id)}
                  onMouseLeave={hoverClose}
                >
                  <div className={open || active ? 'nav-top text-ink' : 'nav-top text-ink/70 hover:text-ink'}>
                    <Link
                      href={menu.href}
                      onClick={closeAll}
                      aria-current={pathname === menu.href ? 'page' : undefined}
                      className={active || open ? 'nav-top-link after:scale-x-100' : 'nav-top-link after:scale-x-0'}
                    >
                      {menu.label}
                    </Link>
                    <button
                      type="button"
                      id={`nav-toggle-${menu.id}`}
                      aria-label={`${open ? 'Hide' : 'Show'} ${menu.label} menu`}
                      aria-expanded={open}
                      aria-controls={`nav-panel-${menu.id}`}
                      onClick={() => toggle(menu.id)}
                      className="nav-top-toggle"
                    >
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180 text-brand' : ''}`} aria-hidden="true" />
                    </button>
                  </div>
                  <DesktopPanel menu={menu} open={open} pathname={pathname} onNavigate={closeAll} icons={hydrated} />
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href={NAV_CTA.href}
          data-cta-position="header"
          onClick={closeAll}
          className="group hidden flex-shrink-0 items-center gap-2 whitespace-nowrap bg-ink px-3.5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-brand xl:inline-flex 2xl:px-5 2xl:text-sm"
        >
          {NAV_CTA.label}
          <ArrowRight className="hidden h-4 w-4 transition-transform group-hover:translate-x-0.5 2xl:block" aria-hidden="true" />
        </Link>

        {/* ── Mobile and tablet toggle ── */}
        <button
          type="button"
          id="nav-mobile-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="nav-mobile"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-ink xl:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {/* ── Mobile and tablet menu ── */}
      {mobileOpen && (
        <nav id="nav-mobile" aria-label="Mobile navigation" className="flex max-h-[calc(100dvh-5rem)] flex-col border-t border-border bg-paper xl:hidden">
          <ul className="flex-1 divide-y divide-border overflow-y-auto overscroll-contain px-6">
            {NAV_MENUS.map((menu) => {
              const open = mobileSection === menu.id;
              return (
                <li key={menu.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`nav-mobile-${menu.id}`}
                    onClick={() => setMobileSection(open ? null : menu.id)}
                    className="flex min-h-[52px] w-full items-center justify-between py-3 text-left text-base font-medium text-ink"
                  >
                    {menu.label}
                    <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${open ? 'rotate-180 text-brand' : 'text-muted-foreground'}`} aria-hidden="true" />
                  </button>
                  <div id={`nav-mobile-${menu.id}`} hidden={!open} className="pb-4">
                    <Link
                      href={menu.href}
                      onClick={() => setMobileOpen(false)}
                      className="mb-2 flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand"
                    >
                      {menu.hubLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {menu.groups.map((group) => (
                      <div key={group.heading} className="mb-3">
                        <p className={group.hideHeading ? 'sr-only' : 'eyebrow mb-1 text-[11px] text-muted-foreground'}>
                          {group.href ? (
                            <Link href={group.href} onClick={() => setMobileOpen(false)} className="inline-flex min-h-[44px] items-center hover:text-brand">
                              {group.heading} <span aria-hidden="true" className="ml-1">→</span>
                            </Link>
                          ) : (
                            group.heading
                          )}
                        </p>
                        <ul className="border-l border-border">
                          {group.links.map((link) => {
                            const Icon = link.icon;
                            const current = isCurrent(pathname, link.href);
                            return (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={() => setMobileOpen(false)}
                                  aria-current={current ? 'page' : undefined}
                                  className={`flex min-h-[44px] items-center gap-3 pl-4 text-sm ${current ? 'text-brand' : 'text-ink/80'} hover:text-brand`}
                                >
                                  {Icon && <Icon className="h-4 w-4 flex-shrink-0 text-brand" aria-hidden="true" />}
                                  {link.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                    {menu.footerLinks?.map((l) => (
                      <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink">
                        {l.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-border bg-paper p-4">
            <Link
              href={NAV_CTA.href}
              data-cta-position="header"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-brand"
            >
              {NAV_CTA.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
