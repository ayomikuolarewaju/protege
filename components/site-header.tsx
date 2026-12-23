'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, ExternalLink, Menu, ShieldCheck, X } from 'lucide-react';
import Logo from './logo';

const links = [{ href: '/', label: 'Home' }, { href: '/gallery', label: 'Our gallery' }, { href: '/blog', label: 'Blog' }, { href: '/contact', label: 'Contact us' }];
const portalLinks = [
  { href: 'https://sms.protegeschools.com.ng/login?portal=admin', label: 'Admin' },
  { href: 'https://sms.protegeschools.com.ng/login?portal=teacher', label: 'Teacher' },
  { href: 'https://sms.protegeschools.com.ng/login?portal=student', label: 'Student' },
  { href: 'https://sms.protegeschools.com.ng/login?portal=parent', label: 'Parent' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [portalsOpen, setPortalsOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cotton/90 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Protege Schools home"><Logo /></Link>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map(link => (
            <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}
              className={`relative py-1 text-[.95rem] font-medium transition-colors hover:text-hibiscus ${isActive(link.href) ? 'text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-hibiscus' : 'text-ink/70'}`}>
              {link.label}
            </Link>
          ))}
          <Link href="/admin" className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white">
            <ShieldCheck size={16} /> Admin
          </Link>
          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              aria-expanded={portalsOpen}
              aria-haspopup="menu"
              onClick={() => setPortalsOpen(!portalsOpen)}
            >
              Portal login <ChevronDown size={15} className={`transition-transform ${portalsOpen ? 'rotate-180' : ''}`} />
            </button>
            {portalsOpen && (
              <div className="absolute right-0 top-[calc(100%+0.75rem)] w-44 rounded-2xl border border-ink/10 bg-white p-2 shadow-soft" role="menu">
                {portalLinks.map(portal => (
                  <a
                    key={portal.label}
                    href={portal.href}
                    target="_blank"
                    rel="noreferrer"
                    role="menuitem"
                    onClick={() => setPortalsOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-ink/75 transition hover:bg-cotton hover:text-hibiscus"
                  >
                    {portal.label} <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <Link href="/contact" className="btn btn-ink">Enquire now</Link>
        </nav>
        <button className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-ink/10 bg-cotton px-5 pb-6 pt-3 md:hidden" aria-label="Mobile navigation">
          {links.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block border-b border-ink/10 py-4 font-display text-2xl font-semibold">{link.label}</Link>
          ))}
          <Link href="/admin" onClick={() => setOpen(false)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-ink/15 px-5 py-4 font-bold text-ink">
            <ShieldCheck size={18} /> Admin
          </Link>
          <div className="mt-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-ink/45">Portal login</p>
            <div className="grid grid-cols-2 gap-3">
              {portalLinks.map(portal => (
                <a
                  key={portal.label}
                  href={portal.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-full border border-ink/15 px-4 py-3 font-bold text-ink"
                >
                  {portal.label} <ExternalLink size={15} />
                </a>
              ))}
            </div>
          </div>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-5 w-full">Enquire now</Link>
        </nav>
      )}
    </header>
  );
}
