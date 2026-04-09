import Link from 'next/link';

export default function Home() {
  const stats = [
    { number: '150+', label: 'Proyek Selesai' },
    { number: '12+',  label: 'Tahun Pengalaman' },
    { number: '80+',  label: 'Klien Puas' },
    { number: '50+',  label: 'Tenaga Ahli' },
  ];

  const services = [
    {
      icon: '🏗️',
      title: 'Konstruksi Bangunan',
      desc: 'Pembangunan gedung, rumah tinggal, dan fasilitas komersial dengan standar kualitas tinggi.',
    },
    {
      icon: '🔨',
      title: 'Renovasi & Retrofit',
      desc: 'Peremajaan bangunan lama agar tampil modern, fungsional, dan efisien.',
    },
    {
      icon: '🏠',
      title: 'Desain Interior',
      desc: 'Konsep ruang yang estetis, nyaman, dan sesuai karakter pengguna.',
    },
    {
      icon: '📋',
      title: 'Manajemen Proyek',
      desc: 'Pengelolaan proyek end-to-end: perencanaan, pengawasan, hingga serah terima.',
    },
    {
      icon: '🔩',
      title: 'Konstruksi Baja',
      desc: 'Struktur baja untuk gudang, pabrik, jembatan, dan bangunan bertingkat.',
    },
    {
      icon: '📐',
      title: 'Konsultasi Teknis',
      desc: 'Analisis struktur, perencanaan anggaran, dan konsultasi teknik sipil profesional.',
    },
  ];

  const whyUs = [
    { title: 'Berpengalaman', desc: 'Lebih dari 12 tahun di industri konstruksi Indonesia.' },
    { title: 'Tepat Waktu',   desc: 'Komitmen penyelesaian proyek sesuai jadwal yang disepakati.' },
    { title: 'Material Terbaik', desc: 'Hanya menggunakan bahan bangunan berstandar SNI.' },
    { title: 'Tim Profesional', desc: 'Insinyur berpengalaman dan tersertifikasi.' },
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1A0D07 0%, #2C1810 40%, #4A2518 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}>
        {/* Background pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(196,149,106,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(196,149,106,0.05) 0%, transparent 50%)',
        }}/>
        {/* Diagonal accent */}
        <div style={{
          position: 'absolute',
          right: '-100px',
          top: '-100px',
          width: '600px',
          height: '600px',
          border: '1px solid rgba(196,149,106,0.1)',
          borderRadius: '50%',
          transform: 'rotate(15deg)',
        }}/>
        <div style={{
          position: 'absolute',
          right: '-50px',
          bottom: '-50px',
          width: '400px',
          height: '400px',
          border: '1px solid rgba(196,149,106,0.08)',
          borderRadius: '50%',
        }}/>

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '80px 24px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
          width: '100%',
        }}>
          <div className="animate-fade-up">
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(196,149,106,0.15)',
              border: '1px solid rgba(196,149,106,0.3)',
              borderRadius: '2px',
              padding: '6px 16px',
              marginBottom: '24px',
            }}>
              <div style={{ width: '6px', height: '6px', backgroundColor: '#C4956A', borderRadius: '50%' }}/>
              <span style={{ color: '#C4956A', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'Barlow, sans-serif', fontWeight: '600' }}>
                Terpercaya Sejak 2012
              </span>
            </div>

            <h1 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: '800',
              color: '#FFFFFF',
              lineHeight: 1.15,
              marginBottom: '24px',
            }}>
              Membangun{' '}
              <span style={{ color: '#C4956A' }}>Masa Depan</span>{' '}
              yang Kokoh
            </h1>

            <p style={{
              color: '#D9B594',
              fontSize: '17px',
              lineHeight: 1.8,
              marginBottom: '40px',
              maxWidth: '480px',
            }}>
              Kang Solution hadir sebagai mitra konstruksi profesional Anda. Kami mengerjakan setiap proyek dengan dedikasi penuh, dari pondasi hingga finishing.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link href="/contact" style={{
                textDecoration: 'none',
                backgroundColor: '#C4956A',
                color: '#1A0D07',
                padding: '16px 36px',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '700',
                fontSize: '14px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                borderRadius: '2px',
                transition: 'all 0.3s',
                display: 'inline-block',
              }}>Mulai Proyek</Link>
              <Link href="/gallery" style={{
                textDecoration: 'none',
                border: '1px solid rgba(196,149,106,0.5)',
                color: '#C4956A',
                padding: '16px 36px',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '600',
                fontSize: '14px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                borderRadius: '2px',
                display: 'inline-block',
              }}>Lihat Portofolio</Link>
            </div>
          </div>

          {/* Right – Stats Card */}
          <div className="animate-slide-right delay-200" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(196,149,106,0.2)',
                borderRadius: '4px',
                padding: '28px 20px',
                backdropFilter: 'blur(10px)',
              }}>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '40px',
                  fontWeight: '800',
                  color: '#C4956A',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}>{s.number}</div>
                <div style={{
                  color: '#D9B594',
                  fontSize: '13px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  fontFamily: 'Barlow, sans-serif',
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            section > div[style*="grid-template-columns: 1fr 1fr"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* ── SERVICES ── */}
      <section style={{
        padding: '100px 0',
        backgroundColor: '#FAF5EF',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{
              color: '#C4956A',
              fontSize: '12px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontFamily: 'Barlow, sans-serif',
              fontWeight: '600',
              marginBottom: '12px',
            }}>Layanan Kami</p>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: '700',
              color: '#2C1810',
              marginBottom: '16px',
            }}>Solusi Konstruksi Lengkap</h2>
            <p style={{ color: '#8B4E35', maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>
              Dari perencanaan hingga serah terima, kami siap menangani seluruh kebutuhan konstruksi Anda.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {services.map((s, i) => (
              <div key={i} style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #EDD5BA',
                borderRadius: '4px',
                padding: '36px 28px',
                transition: 'all 0.3s',
                cursor: 'default',
                borderTop: '3px solid #C4956A',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 16px 40px rgba(44,24,16,0.12)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '36px', marginBottom: '16px' }}>{s.icon}</div>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#2C1810',
                  marginBottom: '10px',
                }}>{s.title}</h3>
                <p style={{ color: '#8B4E35', fontSize: '14px', lineHeight: 1.8 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(135deg, #2C1810, #4A2518)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}>
            <div>
              <p style={{
                color: '#C4956A',
                fontSize: '12px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '600',
                marginBottom: '12px',
              }}>Mengapa Kami</p>
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: '700',
                color: '#FFFFFF',
                marginBottom: '20px',
                lineHeight: 1.3,
              }}>Kepercayaan yang Dibangun Proyek demi Proyek</h2>
              <p style={{ color: '#D9B594', lineHeight: 1.8, marginBottom: '32px' }}>
                Kami memahami bahwa setiap bangunan adalah investasi jangka panjang. Itulah mengapa kami tidak pernah berkompromi dengan kualitas.
              </p>
              <Link href="/about" style={{
                textDecoration: 'none',
                color: '#C4956A',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '600',
                fontSize: '14px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                borderBottom: '1px solid #C4956A',
                paddingBottom: '2px',
              }}>Pelajari Lebih Lanjut →</Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {whyUs.map((w, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'rgba(196,149,106,0.2)',
                    border: '1px solid rgba(196,149,106,0.4)',
                    borderRadius: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: '700',
                    color: '#C4956A',
                    fontSize: '16px',
                  }}>{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <h4 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#FFFFFF',
                      marginBottom: '6px',
                    }}>{w.title}</h4>
                    <p style={{ color: '#A8623F', fontSize: '14px', lineHeight: 1.7 }}>{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <style>{`
            @media (max-width: 768px) {
              div[style*="grid-template-columns: 1fr 1fr"] {
                grid-template-columns: 1fr !important;
                gap: 40px !important;
              }
            }
          `}</style>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: '80px 0',
        backgroundColor: '#FAF5EF',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: '700',
            color: '#2C1810',
            marginBottom: '16px',
          }}>Siap Memulai Proyek Anda?</h2>
          <p style={{ color: '#8B4E35', lineHeight: 1.8, marginBottom: '36px', fontSize: '16px' }}>
            Hubungi kami sekarang untuk konsultasi gratis. Tim ahli kami siap membantu mewujudkan visi Anda.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{
              textDecoration: 'none',
              backgroundColor: '#2C1810',
              color: '#FFFFFF',
              padding: '16px 40px',
              fontFamily: 'Barlow, sans-serif',
              fontWeight: '700',
              fontSize: '14px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              borderRadius: '2px',
            }}>Hubungi Kami</Link>
            <a href="https://wa.me/6281234567890" style={{
              textDecoration: 'none',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              padding: '16px 40px',
              fontFamily: 'Barlow, sans-serif',
              fontWeight: '700',
              fontSize: '14px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              borderRadius: '2px',
            }}>WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}import Link from 'next/link';

export default function Home() {
  const stats = [
    { number: '150+', label: 'Proyek Selesai' },
    { number: '12+',  label: 'Tahun Pengalaman' },
    { number: '80+',  label: 'Klien Puas' },
    { number: '50+',  label: 'Tenaga Ahli' },
  ];

  const services = [
    {
      icon: '🏗️',
      title: 'Konstruksi Bangunan',
      desc: 'Pembangunan gedung, rumah tinggal, dan fasilitas komersial dengan standar kualitas tinggi.',
    },
    {
      icon: '🔨',
      title: 'Renovasi & Retrofit',
      desc: 'Peremajaan bangunan lama agar tampil modern, fungsional, dan efisien.',
    },
    {
      icon: '🏠',
      title: 'Desain Interior',
      desc: 'Konsep ruang yang estetis, nyaman, dan sesuai karakter pengguna.',
    },
    {
      icon: '📋',
      title: 'Manajemen Proyek',
      desc: 'Pengelolaan proyek end-to-end: perencanaan, pengawasan, hingga serah terima.',
    },
    {
      icon: '🔩',
      title: 'Konstruksi Baja',
      desc: 'Struktur baja untuk gudang, pabrik, jembatan, dan bangunan bertingkat.',
    },
    {
      icon: '📐',
      title: 'Konsultasi Teknis',
      desc: 'Analisis struktur, perencanaan anggaran, dan konsultasi teknik sipil profesional.',
    },
  ];

  const whyUs = [
    { title: 'Berpengalaman', desc: 'Lebih dari 12 tahun di industri konstruksi Indonesia.' },
    { title: 'Tepat Waktu',   desc: 'Komitmen penyelesaian proyek sesuai jadwal yang disepakati.' },
    { title: 'Material Terbaik', desc: 'Hanya menggunakan bahan bangunan berstandar SNI.' },
    { title: 'Tim Profesional', desc: 'Insinyur berpengalaman dan tersertifikasi.' },
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1A0D07 0%, #2C1810 40%, #4A2518 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}>
        {/* Background pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(196,149,106,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(196,149,106,0.05) 0%, transparent 50%)',
        }}/>
        {/* Diagonal accent */}
        <div style={{
          position: 'absolute',
          right: '-100px',
          top: '-100px',
          width: '600px',
          height: '600px',
          border: '1px solid rgba(196,149,106,0.1)',
          borderRadius: '50%',
          transform: 'rotate(15deg)',
        }}/>
        <div style={{
          position: 'absolute',
          right: '-50px',
          bottom: '-50px',
          width: '400px',
          height: '400px',
          border: '1px solid rgba(196,149,106,0.08)',
          borderRadius: '50%',
        }}/>

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '80px 24px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
          width: '100%',
        }}>
          <div className="animate-fade-up">
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(196,149,106,0.15)',
              border: '1px solid rgba(196,149,106,0.3)',
              borderRadius: '2px',
              padding: '6px 16px',
              marginBottom: '24px',
            }}>
              <div style={{ width: '6px', height: '6px', backgroundColor: '#C4956A', borderRadius: '50%' }}/>
              <span style={{ color: '#C4956A', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'Barlow, sans-serif', fontWeight: '600' }}>
                Terpercaya Sejak 2012
              </span>
            </div>

            <h1 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: '800',
              color: '#FFFFFF',
              lineHeight: 1.15,
              marginBottom: '24px',
            }}>
              Membangun{' '}
              <span style={{ color: '#C4956A' }}>Masa Depan</span>{' '}
              yang Kokoh
            </h1>

            <p style={{
              color: '#D9B594',
              fontSize: '17px',
              lineHeight: 1.8,
              marginBottom: '40px',
              maxWidth: '480px',
            }}>
              Kang Solution hadir sebagai mitra konstruksi profesional Anda. Kami mengerjakan setiap proyek dengan dedikasi penuh, dari pondasi hingga finishing.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link href="/contact" style={{
                textDecoration: 'none',
                backgroundColor: '#C4956A',
                color: '#1A0D07',
                padding: '16px 36px',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '700',
                fontSize: '14px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                borderRadius: '2px',
                transition: 'all 0.3s',
                display: 'inline-block',
              }}>Mulai Proyek</Link>
              <Link href="/gallery" style={{
                textDecoration: 'none',
                border: '1px solid rgba(196,149,106,0.5)',
                color: '#C4956A',
                padding: '16px 36px',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '600',
                fontSize: '14px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                borderRadius: '2px',
                display: 'inline-block',
              }}>Lihat Portofolio</Link>
            </div>
          </div>

          {/* Right – Stats Card */}
          <div className="animate-slide-right delay-200" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(196,149,106,0.2)',
                borderRadius: '4px',
                padding: '28px 20px',
                backdropFilter: 'blur(10px)',
              }}>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '40px',
                  fontWeight: '800',
                  color: '#C4956A',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}>{s.number}</div>
                <div style={{
                  color: '#D9B594',
                  fontSize: '13px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  fontFamily: 'Barlow, sans-serif',
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            section > div[style*="grid-template-columns: 1fr 1fr"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* ── SERVICES ── */}
      <section style={{
        padding: '100px 0',
        backgroundColor: '#FAF5EF',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{
              color: '#C4956A',
              fontSize: '12px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontFamily: 'Barlow, sans-serif',
              fontWeight: '600',
              marginBottom: '12px',
            }}>Layanan Kami</p>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: '700',
              color: '#2C1810',
              marginBottom: '16px',
            }}>Solusi Konstruksi Lengkap</h2>
            <p style={{ color: '#8B4E35', maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>
              Dari perencanaan hingga serah terima, kami siap menangani seluruh kebutuhan konstruksi Anda.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {services.map((s, i) => (
              <div key={i} style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #EDD5BA',
                borderRadius: '4px',
                padding: '36px 28px',
                transition: 'all 0.3s',
                cursor: 'default',
                borderTop: '3px solid #C4956A',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 16px 40px rgba(44,24,16,0.12)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '36px', marginBottom: '16px' }}>{s.icon}</div>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#2C1810',
                  marginBottom: '10px',
                }}>{s.title}</h3>
                <p style={{ color: '#8B4E35', fontSize: '14px', lineHeight: 1.8 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(135deg, #2C1810, #4A2518)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}>
            <div>
              <p style={{
                color: '#C4956A',
                fontSize: '12px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '600',
                marginBottom: '12px',
              }}>Mengapa Kami</p>
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: '700',
                color: '#FFFFFF',
                marginBottom: '20px',
                lineHeight: 1.3,
              }}>Kepercayaan yang Dibangun Proyek demi Proyek</h2>
              <p style={{ color: '#D9B594', lineHeight: 1.8, marginBottom: '32px' }}>
                Kami memahami bahwa setiap bangunan adalah investasi jangka panjang. Itulah mengapa kami tidak pernah berkompromi dengan kualitas.
              </p>
              <Link href="/about" style={{
                textDecoration: 'none',
                color: '#C4956A',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '600',
                fontSize: '14px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                borderBottom: '1px solid #C4956A',
                paddingBottom: '2px',
              }}>Pelajari Lebih Lanjut →</Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {whyUs.map((w, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'rgba(196,149,106,0.2)',
                    border: '1px solid rgba(196,149,106,0.4)',
                    borderRadius: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: '700',
                    color: '#C4956A',
                    fontSize: '16px',
                  }}>{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <h4 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#FFFFFF',
                      marginBottom: '6px',
                    }}>{w.title}</h4>
                    <p style={{ color: '#A8623F', fontSize: '14px', lineHeight: 1.7 }}>{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <style>{`
            @media (max-width: 768px) {
              div[style*="grid-template-columns: 1fr 1fr"] {
                grid-template-columns: 1fr !important;
                gap: 40px !important;
              }
            }
          `}</style>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: '80px 0',
        backgroundColor: '#FAF5EF',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: '700',
            color: '#2C1810',
            marginBottom: '16px',
          }}>Siap Memulai Proyek Anda?</h2>
          <p style={{ color: '#8B4E35', lineHeight: 1.8, marginBottom: '36px', fontSize: '16px' }}>
            Hubungi kami sekarang untuk konsultasi gratis. Tim ahli kami siap membantu mewujudkan visi Anda.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{
              textDecoration: 'none',
              backgroundColor: '#2C1810',
              color: '#FFFFFF',
              padding: '16px 40px',
              fontFamily: 'Barlow, sans-serif',
              fontWeight: '700',
              fontSize: '14px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              borderRadius: '2px',
            }}>Hubungi Kami</Link>
            <a href="https://wa.me/6281234567890" style={{
              textDecoration: 'none',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              padding: '16px 40px',
              fontFamily: 'Barlow, sans-serif',
              fontWeight: '700',
              fontSize: '14px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              borderRadius: '2px',
            }}>WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}