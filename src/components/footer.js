import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#1A0D07',
      color: '#D9B594',
      padding: '60px 0 30px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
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
                color: '#1A0D07',
                borderRadius: '4px',
              }}>K</div>
              <div>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: '700',
                  fontSize: '16px',
                  color: '#FFFFFF',
                }}>Kang Solution</div>
                <div style={{
                  fontSize: '10px',
                  color: '#C4956A',
                  letterSpacing: '2px',
                }}>CONSTRUCTION</div>
              </div>
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.8, color: '#A8623F' }}>
              Membangun mimpi Anda menjadi kenyataan dengan kualitas terbaik dan pengalaman bertahun-tahun.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '16px',
              color: '#FFFFFF',
              marginBottom: '20px',
            }}>Navigasi</h4>
            {[
              { href: '/',        label: 'Home'    },
              { href: '/about',   label: 'Tentang Kami' },
              { href: '/gallery', label: 'Gallery' },
              { href: '/client',  label: 'Client'  },
              { href: '/contact', label: 'Kontak'  },
            ].map(l => (
              <Link key={l.href} href={l.href} style={{
                display: 'block',
                color: '#A8623F',
                textDecoration: 'none',
                fontSize: '14px',
                marginBottom: '8px',
                transition: 'color 0.2s',
              }}>{l.label}</Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '16px',
              color: '#FFFFFF',
              marginBottom: '20px',
            }}>Layanan</h4>
            {['Konstruksi Bangunan', 'Renovasi & Retrofit', 'Desain Interior', 'Manajemen Proyek', 'Konsultasi Teknis'].map(s => (
              <p key={s} style={{
                color: '#A8623F',
                fontSize: '14px',
                marginBottom: '8px',
              }}>{s}</p>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '16px',
              color: '#FFFFFF',
              marginBottom: '20px',
            }}>Kontak</h4>
            {[
              { icon: '📍', text: 'Jl. Konstruksi No. 12, Bandung, Jawa Barat' },
              { icon: '📞', text: '+62 812-3456-7890'   },
              { icon: '✉️', text: 'info@kangsolution.id' },
              { icon: '🕐', text: 'Sen–Sab, 08.00–17.00 WIB' },
            ].map(c => (
              <div key={c.text} style={{
                display: 'flex',
                gap: '10px',
                marginBottom: '12px',
                alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '14px' }}>{c.icon}</span>
                <span style={{ color: '#A8623F', fontSize: '14px', lineHeight: 1.5 }}>{c.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid #4A2518',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ color: '#6B3A2A', fontSize: '13px' }}>
            © 2025 Kang Solution. All rights reserved.
          </p>
          <p style={{ color: '#6B3A2A', fontSize: '13px' }}>
            Dibangun dengan ❤️ untuk Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}