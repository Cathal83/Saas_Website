"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

// Add or remove entries to control which pages show a CTA and what it says
const CTA_CONFIG = {
  '/products/sbca': { label: 'Get 90% off Accounting', href: '#pricing' },
  '/products/sbcp': { label: 'Get 90% off Payroll', href: '#pricing' },
};

const Header = () => {
  const pathname = usePathname();
  const cta = CTA_CONFIG[pathname] ?? null;
  const [submenuOpen, setSubmenuOpen] = useState(false);

  return (
    <header className="next-header">
        <div className="container">
            <div className="next-navbar-main">
                <div className="next-navbar-brand">
                    <Link href="/"><img src="https://www.sage.com/en-gb/-/media/images/sagedotcom/master/global%20navigation/sage-logo.svg?iar=0&hash=F4B50BF52FD8E47167244448703DEE3E" alt="Saiste Next Logo" title="Saiste Next Homepage" /></Link>
                </div>
                {!pathname.includes('/cart') ? <div className="next-navbar-nav">
                    <ul className="next-navbar-nav-list">
                        <li>
                            <button className="next-navbar-button" onClick={() => setSubmenuOpen(!submenuOpen)}>Products & Solutions</button>
                            <ul className={`next-navbar-submenu ${submenuOpen ? 'open' : ''}`}>
                                <li><Link href="/products/sbca">SBCA</Link></li>
                                <li><Link href="/products/sbcp">SBCP</Link></li>
                            </ul>
                        </li>
                        <li><Link href="/accountants">Accountants</Link></li>
                    </ul>
                </div> : null}
            </div>
            {cta && (
                <div className="next-navbar-cta">
                    <Link href={cta.href} className="next-cta-button">{cta.label}</Link>
                </div>
            )}
        </div>
    </header>
  )
}

export default Header