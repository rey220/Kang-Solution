export const metadata = {
  title: 'Tentang Kami – Kang Solution',
};

export default function AboutPage() {
  const team = [
    { name: 'Budi Santoso',   role: 'CEO & Founder',      initial: 'B' },
    { name: 'Rini Wijaya',    role: 'Head of Engineering', initial: 'R' },
    { name: 'Andi Pratama',   role: 'Project Manager',    initial: 'A' },
    { name: 'Siti Rahayu',    role: 'Interior Designer',  initial: 'S' },
  ];

  const values = [
    { icon: '⚙️', title: 'Presisi',    desc: 'Setiap detail dikerjakan dengan akurasi tinggi.' },
    { icon: '🤝', title: 'Integritas', desc: 'Transparan dalam setiap proses dan anggaran.'   },
    { icon: '🌱', title: 'Inovasi',    desc: 'Mengadopsi teknologi dan metode terkini.'       },
    { icon: '🏆', title: 'Kualitas',   desc: 'Material dan workmanship standar terbaik.'      },
  ];

  return (
    <>
      {/* Hero */}
      <section style={{
        paddingTop: '140px',
        paddingBottom: '80px',
        background: 'linear-gradient(135deg, #1A0D07, #2C1810)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <p style={{
            color: '#C4956A', fontSize: '12px', letterSpacing: '3px',
            textTransform: 'uppercase', fontFamily: 'Barlow, sans-serif',
            fontWeight: '600', marginBottom: '12px',
          }}>Tentang Kami</p>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: '800', color: '#FFFFFF', marginBottom: '20px', lineHeight: 1.2,
          }}>Siapa Kami?</h1>
          <p style={{ color: '#D9B594', fontSize: '17px', lineHeight: 1.8 }}>
            Kang Solution adalah perusahaan konstruksi yang berdiri sejak 2012 dengan misi memberikan solusi bangunan berkualitas tinggi yang terjangkau untuk semua kalangan.
          </p>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '100px 0', backgroundColor: '#FAF5EF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}>
            <div>
              <p style={{
                color: '#C4956A', fontSize: '12px', letterSpacing: '3px',
                textTransform: 'uppercase', fontFamily: 'Barlow, sans-serif',
                fontWeight: '600', marginBottom: '12px',
              }}>Cerita Kami</p>
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(26px, 3vw, 38px)',
                fontWeight: '700', color: '#2C1810',
                marginBottom: '20px', lineHeight: 1.3,
              }}>Lebih dari Sekadar Kontraktor</h2>
              <p style={{ color: '#6B3A2A', lineHeight: 1.9, marginBottom: '16px' }}>
                Didirikan oleh praktisi berpengalaman di bidang teknik sipil, Kang Solution lahir dari keyakinan bahwa konstruksi berkualitas harusnya bisa dinikmati semua orang — bukan hanya proyek-proyek besar.
              </p>
              <p style={{ color: '#6B3A2A', lineHeight: 1.9, marginBottom: '16px' }}>
                Dalam 12 tahun perjalanannya, kami telah menyelesaikan lebih dari 150 proyek, mulai dari rumah tinggal sederhana hingga gedung perkantoran komersial, tersebar di berbagai kota di Indonesia.
              </p>
              <p style={{ color: '#6B3A2A', lineHeight: 1.9 }}>
                Visi kami sederhana: setiap bangunan yang kami bangun harus kokoh, estetis, dan bertahan melewati generasi.
              </p>
            </div>

            {/* Milestone */}
            <div>
              {[
                { year: '2012', event: 'Kang Solution berdiri di Bandung' },
                { year: '2015', event: 'Ekspansi layanan ke Jakarta & Surabaya' },
                { year: '2018', event: 'Raih sertifikasi ISO 9001 manajemen kualitas' },
                { year: '2021', event: 'Proyek ke-100 diselesaikan tepat waktu' },
                { year: '2024', event: 'Membuka divisi desain interior in-house' },
              ].map((m, i) => (
                <div key={i} style={{
                  display: 'flex', gap: '20px', marginBottom: '28px', alignItems: 'flex-start',
                }}>
                  <div style={{
                    backgroundColor: '#2C1810', color: '#C4956A',
                    padding: '6px 12px', borderRadius: '2px',
                    fontFamily: 'Barlow, sans-serif', fontWeight: '700',
                    fontSize: '13px', flexShrink: 0, letterSpacing: '1px',
                  }}>{m.year}</div>
                  <div style={{
                    borderLeft: '2px solid #EDD5BA', paddingLeft: '20px',
                    color: '#4A2518', fontSize: '15px', lineHeight: 1.6,
                  }}>{m.event}</div>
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

      {/* Values */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: '700', color: '#2C1810', marginBottom: '12px',
            }}>Nilai-Nilai Kami</h2>
            <p style={{ color: '#8B4E35' }}>Prinsip yang mendasari setiap pekerjaan kami</p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px',
          }}>
            {values.map((v, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '40px 24px',
                backgroundColor: '#FAF5EF', borderRadius: '4px',
                border: '1px solid #EDD5BA',
              }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{v.icon}</div>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '20px', fontWeight: '700',
                  color: '#2C1810', marginBottom: '10px',
                }}>{v.title}</h3>
                <p style={{ color: '#8B4E35', fontSize: '14px', lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '80px 0', backgroundColor: '#FAF5EF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: '700', color: '#2C1810', marginBottom: '12px',
            }}>Tim Kami</h2>
            <p style={{ color: '#8B4E35' }}>Orang-orang berpengalaman di balik setiap proyek</p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
          }}>
            {team.map((t, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '40px 20px',
                backgroundColor: '#FFFFFF', borderRadius: '4px',
                border: '1px solid #EDD5BA',
              }}>
                <div style={{
                  width: '80px', height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #4A2518, #C4956A)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: '800', fontSize: '32px', color: '#FFFFFF',
                }}>{t.initial}</div>
                <h4 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '18px', fontWeight: '700',
                  color: '#2C1810', marginBottom: '4px',
                }}>{t.name}</h4>
                <p style={{ color: '#C4956A', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'Barlow, sans-serif' }}>
                  {t.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}