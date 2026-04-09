'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/',        label: 'Home'    },
    { href: '/about',   label: 'About'   },
    { href: '/gallery', label: 'Gallery' },
    { href: '/client',  label: 'Client'  },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? '#2C1810' : 'transparent',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.3)' : 'none',
        padding: scrolled ? '12px 0' : '20px 0',
      }}
    >
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#C4956A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Playfair Display, serif',
              fontWeight: '900',
              fontSize: '20px',
              color: '#2C1810',
              borderRadius: '4px',
            }}>K</div>
            <div>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontWeight: '700',
                fontSize: '18px',
                color: '#FFFFFF',
                lineHeight: 1.1,
              }}>Kang Solution</div>
              <div style={{
                fontSize: '10px',
                color: '#C4956A',
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}>Construction</div>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{
          display: 'flex',
          gap: '32px',
          alignItems: 'center',
        }} className="hidden-mobile">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                textDecoration: 'none',
                color: pathname === link.href ? '#C4956A' : '#FFFFFF',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '500',
                fontSize: '14px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
                borderBottom: pathname === link.href ? '2px solid #C4956A' : '2px solid transparent',
                paddingBottom: '2px',
              }}
            >{link.label}</Link>
          ))}
          <Link href="/contact" style={{
            textDecoration: 'none',
            backgroundColor: '#C4956A',
            color: '#2C1810',
            padding: '10px 24px',
            fontFamily: 'Barlow, sans-serif',
            fontWeight: '700',
            fontSize: '13px',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            borderRadius: '2px',
            transition: 'background 0.2s',
          }}>Konsultasi</Link>
        </div>

        {/* Mobile Burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
          }}
          className="show-mobile"
        >
          <div style={{
            width: '24px',
            height: '2px',
            backgroundColor: '#FFFFFF',
            marginBottom: '5px',
            transition: 'all 0.3s',
            transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
          }}/>
          <div style={{
            width: '24px',
            height: '2px',
            backgroundColor: '#FFFFFF',
            marginBottom: '5px',
            opacity: menuOpen ? 0 : 1,
          }}/>
          <div style={{
            width: '24px',
            height: '2px',
            backgroundColor: '#FFFFFF',
            transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            transition: 'all 0.3s',
          }}/>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          backgroundColor: '#2C1810',
          padding: '20px 24px',
          borderTop: '1px solid #4A2518',
        }}>
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                textDecoration: 'none',
                color: pathname === link.href ? '#C4956A' : '#FFFFFF',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '500',
                fontSize: '16px',
                padding: '12px 0',
                borderBottom: '1px solid #4A2518',
                letterSpacing: '1px',
              }}
            >{link.label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
}