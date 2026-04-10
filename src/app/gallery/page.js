'use client';

const projects = [
  { id: 1,  category: 'Residensial',  title: 'Villa Modern Minimalis',   location: 'Bandung',    year: '2024', size: '320 m²',   color: '#4A2518' },
  { id: 2,  category: 'Komersial',    title: 'Ruko 3 Lantai',            location: 'Jakarta',    year: '2024', size: '480 m²',   color: '#2C1810' },
  { id: 3,  category: 'Renovasi',     title: 'Renovasi Rumah Klasik',    location: 'Bandung',    year: '2023', size: '180 m²',   color: '#6B3A2A' },
  { id: 4,  category: 'Komersial',    title: 'Gedung Perkantoran',       location: 'Surabaya',   year: '2023', size: '1.200 m²', color: '#3D1F0D' },
  { id: 5,  category: 'Residensial',  title: 'Perumahan Cluster Elite',  location: 'Depok',      year: '2023', size: '2.000 m²', color: '#5A2E1A' },
  { id: 6,  category: 'Interior',     title: 'Desain Interior Kantor',   location: 'Jakarta',    year: '2022', size: '650 m²',   color: '#4A2518' },
  { id: 7,  category: 'Residensial',  title: 'Rumah Tropis 2 Lantai',    location: 'Bali',       year: '2022', size: '240 m²',   color: '#2C1810' },
  { id: 8,  category: 'Komersial',    title: 'Restoran & Café',          location: 'Bandung',    year: '2022', size: '350 m²',   color: '#6B3A2A' },
  { id: 9,  category: 'Renovasi',     title: 'Renovasi Hotel Boutique',  location: 'Yogyakarta', year: '2021', size: '900 m²',   color: '#3D1F0D' },
];

const cats = ['Semua', 'Residensial', 'Komersial', 'Renovasi', 'Interior'];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        paddingTop: '140px', paddingBottom: '80px',
        background: 'linear-gradient(135deg, #1A0D07, #2C1810)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 24px' }}>
          <p style={{
            color: '#C4956A', fontSize: '12px', letterSpacing: '3px',
            textTransform: 'uppercase', fontFamily: 'Barlow, sans-serif',
            fontWeight: '600', marginBottom: '12px',
          }}>Portofolio</p>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: '800', color: '#FFFFFF', marginBottom: '16px',
          }}>Gallery Proyek</h1>
          <p style={{ color: '#D9B594', lineHeight: 1.8 }}>
            Setiap proyek adalah karya yang kami banggakan. Berikut sebagian dari portofolio kami.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section style={{ padding: '80px 0', backgroundColor: '#FAF5EF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

          {/* Category pills */}
          <div style={{
            display: 'flex', gap: '12px', flexWrap: 'wrap',
            justifyContent: 'center', marginBottom: '48px',
          }}>
            {cats.map((c, i) => (
              <div key={c} style={{
                padding: '8px 20px',
                backgroundColor: i === 0 ? '#2C1810' : '#FFFFFF',
                color: i === 0 ? '#FFFFFF' : '#4A2518',
                border: '1px solid #EDD5BA',
                borderRadius: '2px',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '600',
                fontSize: '13px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}>{c}</div>
            ))}
          </div>

          {/* Project Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '24px',
          }}>
            {projects.map((p) => (
              <div key={p.id} style={{
                borderRadius: '4px',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '1px solid #EDD5BA',
                transition: 'all 0.3s',
                cursor: 'pointer',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(44,24,16,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Image placeholder */}
                <div style={{
                  height: '220px',
                  background: `linear-gradient(135deg, ${p.color}, #C4956A)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative',
                }}>
                  <span style={{ fontSize: '60px', opacity: 0.3 }}>🏗️</span>
                  <div style={{
                    position: 'absolute', top: '12px', left: '12px',
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    padding: '4px 12px', borderRadius: '2px',
                    color: '#FFFFFF', fontSize: '11px',
                    letterSpacing: '1.5px', textTransform: 'uppercase',
                    fontFamily: 'Barlow, sans-serif', fontWeight: '600',
                  }}>{p.category}</div>
                </div>

                <div style={{ padding: '24px' }}>
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '18px', fontWeight: '700',
                    color: '#2C1810', marginBottom: '8px',
                  }}>{p.title}</h3>
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {[
                      { icon: '📍', text: p.location },
                      { icon: '📅', text: p.year },
                      { icon: '📐', text: p.size },
                    ].map(d => (
                      <span key={d.text} style={{
                        color: '#8B4E35', fontSize: '13px',
                        display: 'flex', alignItems: 'center', gap: '4px',
                      }}>{d.icon} {d.text}</span>
                    ))}
                  </div>
                  <div style={{
                    color: '#C4956A', fontSize: '13px', fontFamily: 'Barlow, sans-serif',
                    fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase',
                  }}>Lihat Detail →</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}