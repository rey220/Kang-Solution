// export const metadata = { title: 'Client – Kang Solution' };
'use client'
const clients = [
  { name: 'PT. Maju Bersama',      sector: 'Properti',       initial: 'MB', projects: 5 },
  { name: 'Graha Nusantara Group', sector: 'Real Estate',    initial: 'GN', projects: 3 },
  { name: 'Dinas PU Kota Bandung', sector: 'Pemerintahan',   initial: 'PU', projects: 7 },
  { name: 'Hotel Sejahtera',        sector: 'Hospitality',    initial: 'HS', projects: 2 },
  { name: 'PT. Teknindo Utama',    sector: 'Industri',       initial: 'TU', projects: 4 },
  { name: 'Yayasan Pendidikan Harapan', sector: 'Pendidikan', initial: 'YP', projects: 3 },
  { name: 'Klinik Sehat Abadi',    sector: 'Kesehatan',      initial: 'KS', projects: 2 },
  { name: 'CV. Bangunan Jaya',     sector: 'Konstruksi',     initial: 'BJ', projects: 6 },
];

const testimonials = [
  {
    name: 'Ir. Doni Prasetyo',
    role: 'Direktur, PT. Maju Bersama',
    text: 'Kang Solution benar-benar profesional. Proyek gedung kantor kami selesai tepat waktu dan hasilnya melampaui ekspektasi. Sangat merekomendasikan!',
    rating: 5,
    initial: 'D',
  },
  {
    name: 'Sdr. Hendra Wijaya',
    role: 'Pemilik Villa Puncak',
    text: 'Dari desain hingga finishing, semua dikerjakan dengan sangat rapi dan detail. Komunikasi tim juga lancar, tidak ada yang perlu saya khawatirkan.',
    rating: 5,
    initial: 'H',
  },
  {
    name: 'Ibu Ratna Sari',
    role: 'Manager, Hotel Sejahtera',
    text: 'Renovasi hotel kami dikerjakan dalam waktu 3 bulan tanpa mengganggu operasional. Hasilnya luar biasa, tamu pun banyak memberi pujian.',
    rating: 5,
    initial: 'R',
  },
];

export default function ClientPage() {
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
          }}>Klien Kami</p>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: '800', color: '#FFFFFF', marginBottom: '16px',
          }}>Kepercayaan Klien, Kebanggaan Kami</h1>
          <p style={{ color: '#D9B594', lineHeight: 1.8 }}>
            Kami telah dipercaya oleh berbagai klien dari beragam sektor industri. Setiap kepercayaan adalah tanggung jawab yang kami emban dengan serius.
          </p>
        </div>
      </section>

      {/* Client grid */}
      <section style={{ padding: '100px 0', backgroundColor: '#FAF5EF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: '700', color: '#2C1810', marginBottom: '12px',
            }}>Klien & Mitra Kami</h2>
            <p style={{ color: '#8B4E35' }}>80+ klien telah mempercayai Kang Solution</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '24px',
          }}>
            {clients.map((c, i) => (
              <div key={i} style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #EDD5BA',
                borderRadius: '4px',
                padding: '28px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#C4956A';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(44,24,16,0.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#EDD5BA';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  width: '56px', height: '56px', borderRadius: '4px',
                  background: 'linear-gradient(135deg, #2C1810, #6B3A2A)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: '800', fontSize: '20px', color: '#C4956A',
                  flexShrink: 0,
                }}>{c.initial}</div>
                <div>
                  <h4 style={{
                    fontFamily: 'Barlow, sans-serif', fontWeight: '700',
                    fontSize: '15px', color: '#2C1810', marginBottom: '4px',
                  }}>{c.name}</h4>
                  <p style={{ color: '#8B4E35', fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    {c.sector}
                  </p>
                  <p style={{ color: '#C4956A', fontSize: '12px', marginTop: '4px', fontWeight: '600' }}>
                    {c.projects} proyek selesai
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: '700', color: '#2C1810', marginBottom: '12px',
            }}>Kata Mereka</h2>
            <p style={{ color: '#8B4E35' }}>Testimoni langsung dari klien kami</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
          }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{
                backgroundColor: '#FAF5EF',
                border: '1px solid #EDD5BA',
                borderRadius: '4px',
                padding: '36px 28px',
                borderTop: '3px solid #C4956A',
              }}>
                <div style={{
                  color: '#C4956A', fontSize: '24px', letterSpacing: '2px',
                  marginBottom: '16px',
                }}>{'★'.repeat(t.rating)}</div>
                <p style={{
                  color: '#4A2518', lineHeight: 1.8, fontStyle: 'italic',
                  fontSize: '15px', marginBottom: '24px',
                }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #4A2518, #C4956A)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Playfair Display, serif', fontWeight: '800',
                    fontSize: '18px', color: '#FFFFFF',
                  }}>{t.initial}</div>
                  <div>
                    <div style={{
                      fontFamily: 'Barlow, sans-serif', fontWeight: '700',
                      fontSize: '14px', color: '#2C1810',
                    }}>{t.name}</div>
                    <div style={{ color: '#C4956A', fontSize: '12px' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}