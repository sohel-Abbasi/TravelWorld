"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar, { AuthNavbar } from "./Navbar";

export default function NavbarWrapper() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Determine if navbar should be transparent (only on home page)
  const isHomePage = pathname === "/";

  // Show auth navbar on auth and onboarding pages
  const showAuthNavbar =
    pathname?.startsWith("/auth") || pathname?.startsWith("/onboarding");

  // Don't show any navbar on dashboard (has its own)
  const hideNavbar = pathname?.startsWith("/dashboard");

  useEffect(() => {
    if (hideNavbar) {
      return;
    }

    if (isHomePage) {
      // Only track scroll on home page for transparency effect
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      // On other pages, navbar should always be visible (solid)
      setIsScrolled(true);
    }
  }, [isHomePage, hideNavbar]);

  // Don't render navbar on dashboard (has its own layout)
  if (hideNavbar) {
    return null;
  }

  // Render auth navbar for auth and onboarding pages
  if (showAuthNavbar) {
    return <AuthNavbar />;
  }

  return <Navbar isScrolled={isScrolled} />;
}
