import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Mail } from 'lucide-react';
import { navigation, isInSection, defaultPath } from './navigation';
import { profile } from '../../data/site';

const topItemClass = (active) =>
  `relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] transition-colors duration-150 ${
    active ? 'text-ink' : 'text-slate hover:text-ink'
  }`;

const ActiveMark = () => (
  <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-[13px] h-[2px] rounded-full bg-ledger" />
);

const MenuLink = ({ child, onSelect }) => {
  const inner = (
    <>
      <span className="block text-[0.95rem] font-medium text-ink">{child.label}</span>
      <span className="block font-serif text-[0.95rem] text-slate">{child.description}</span>
    </>
  );
  const className = 'block rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-paper';
  return child.external ? (
    <a href={child.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onSelect}>
      {inner}
    </a>
  ) : (
    <Link to={child.to} className={className} onClick={onSelect}>
      {inner}
    </Link>
  );
};

const DropdownItem = ({ item, open, onOpen, onClose, active }) => {
  const closeTimer = useRef(null);
  const cancelClose = () => clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(onClose, 160);
  };

  return (
    <li
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        onOpen();
      }}
      onMouseLeave={scheduleClose}
    >
      <span className={`${topItemClass(active || open)} !gap-0 !p-0`}>
        {/* The label goes to the section's first page; the arrow opens the menu without leaving the page. */}
        <Link to={defaultPath(item)} className="rounded-l-full py-2 pl-3.5 pr-1" onClick={onClose}>
          {item.label}
        </Link>
        <button
          type="button"
          className="rounded-r-full py-2 pl-0.5 pr-3"
          aria-label={`${item.label} menu`}
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => (open ? onClose() : onOpen())}
        >
          <ChevronDown className={`h-4 w-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
        {active && <ActiveMark />}
      </span>
      {open && (
        <div className="menu-in absolute left-0 top-full pt-3">
          <ul className="w-72 rounded-2xl border border-rule bg-paper-raised p-2 shadow-[0_18px_40px_-20px_rgba(15,30,51,0.35)]">
            {item.children.map((child) => (
              <li key={child.label}>
                <MenuLink child={child} onSelect={onClose} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

const TopNav = () => {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  // Close everything when the route changes.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape and outside clicks close an open menu.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  return (
    <header ref={navRef} className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5 text-ink" aria-label={`${profile.name}, home`}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[0.8rem] font-semibold tracking-tight text-paper">
            KB
          </span>
          <span className="text-[1.05rem] font-semibold tracking-tight">{profile.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) =>
              item.children ? (
                <DropdownItem
                  key={item.label}
                  item={item}
                  active={isInSection(item, pathname)}
                  open={openMenu === item.label}
                  onOpen={() => setOpenMenu(item.label)}
                  onClose={() => setOpenMenu((current) => (current === item.label ? null : current))}
                />
              ) : (
                <li key={item.label}>
                  <NavLink to={item.to} className={({ isActive }) => topItemClass(isActive)}>
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && <ActiveMark />}
                      </>
                    )}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={`mailto:${profile.email}`} className="btn-primary hidden sm:inline-flex !py-2">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Get in touch
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Main" className="menu-in border-t border-rule bg-paper-raised lg:hidden">
          <ul className="mx-auto max-w-page divide-y divide-rule px-5 py-2 sm:px-8">
            {navigation.map((item) => (
              <li key={item.label} className="py-3">
                {item.children ? (
                  <>
                    <Link to={defaultPath(item)} className="inline-block pb-1 text-[0.85rem] text-slate hover:text-ink">
                      {item.label}
                    </Link>
                    <ul className="grid grid-cols-2 gap-x-4">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          {child.external ? (
                            <a href={child.href} target="_blank" rel="noopener noreferrer" className="block py-1.5 text-[1.05rem] text-ink">
                              {child.label}
                            </a>
                          ) : (
                            <NavLink
                              to={child.to}
                              end
                              className={({ isActive }) => `block py-1.5 text-[1.05rem] ${isActive ? 'text-ledger' : 'text-ink'}`}
                            >
                              {child.label}
                            </NavLink>
                          )}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `block py-1 text-[1.05rem] ${isActive ? 'text-ledger' : 'text-ink'}`}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
            <li className="py-4 sm:hidden">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get in touch
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default TopNav;
