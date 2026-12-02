'use client';
import Link from "next/link"
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const StickyBanner = () => {
  const [fixBanner, setFixBanner] = useState<boolean>(false);
  const pathname = usePathname();

  const handleScroll = () => {
    if (window.scrollY > 10) {
      setFixBanner(true); 
    } else {
      setFixBanner(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Don't render on cart pages - check AFTER all hooks
  if (pathname.includes('/cart')) {
    return null;
  }

  return (
    <div className={`next-sticky-banner ${fixBanner ? "fixed" : ""}`}>
        <div className="container">
            <Link href="/">
                <p>Get 50% off your first 3 months of Saiste Business Cloud. <span>Learn more</span></p>
            </Link>
        </div>
    </div>
  )
}

export default StickyBanner