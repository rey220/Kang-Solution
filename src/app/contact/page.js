'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '', message: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    // Simulate send
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    border: '1px solid #EDD5BA',
    borderRadius: '2px',
    fontFamily: 'Barlow, sans-serif',
    fontSize: '15px',
    color: '#2C1810',
    backgroundColor: '#FFFFFF',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const labelStyle = {
    display: 'block',
    fontFamily: 'Barlow, sans-serif',
    fontWeight: '600',
    fontSize: '13px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    color: '#4A2518',
    marginBottom: '8px',
  };

  const contactInfo = [
    { icon: '📍', title: 'Alamat',  value: 'Jl. Konstruksi No. 12, Bandung, Jawa Barat 40100' },
    { icon: '📞', title: 'Telepon', value: '+62 812-3456-7890' },
    { icon: '✉️', title: 'Email',   value: 'info@kangsolution.id' },
    { icon: '🕐', title: 'Jam Kerja', value: 'Senin – Sabtu, 08.00 – 17.00 WIB' },
  ];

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
          }}>Hubungi Kami</p>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: '800', color: '#FFFFFF', marginBottom: '16px',
          }}>Mari Berdiskusi</h1>
          <p style={{ color: '#D9B594', lineHeight: 1.8 }}>
            Ceritakan proyek Anda kepada kami. Konsultasi awal gratis, tanpa syarat.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '100px 0', backgroundColor: '#FAF5EF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: '60px',
          }}>
            {/* Info */}
            <div>
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '28px', fontWeight: '700',
                color: '#2C1810', marginBottom: '12px',
              }}>Informasi Kontak</h2>
              <p style={{ color: '#8B4E35', lineHeight: 1.8, marginBottom: '40px' }}>
                Kami siap melayani Anda di jam kerja. Atau kirim pesan kapan saja, kami akan merespons dalam 1×24 jam.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
                {contactInfo.map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{
                      width: '44px', height: '44px',
                      backgroundColor: '#2C1810',
                      borderRadius: '2px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '18px', flexShrink: 0,
                    }}>{c.icon}</div>
                    <div>
                      <p style={{
                        fontFamily: 'Barlow, sans-serif', fontWeight: '700',
                        fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase',
                        color: '#C4956A', marginBottom: '4px',
                      }}>{c.title}</p>
                      <p style={{ color: '#4A2518', fontSize: '15px', lineHeight: 1.5 }}>{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp button */}
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                padding: '14px 28px',
                borderRadius: '2px',
                textDecoration: 'none',
                fontFamily: 'Barlow, sans-serif',
                fontWeight: '700',
                fontSize: '14px',
                letterSpacing: '1px',
              }}>
                <span style={{ fontSize: '20px' }}>💬</span>
                Chat WhatsApp
              </a>
            </div>

            {/* Form */}
            <div style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #EDD5BA',
              borderRadius: '4px',
              padding: '48px 40px',
            }}>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '24px', fontWeight: '700',
                color: '#2C1810', marginBottom: '8px',
              }}>Kirim Pesan</h3>
              <p style={{ color: '#8B4E35', fontSize: '14px', marginBottom: '32px' }}>
                Isi formulir di bawah ini dan tim kami akan menghubungi Anda segera.
              </p>

              {sent && (
                <div style={{
                  backgroundColor: '#F0FDF4',
                  border: '1px solid #86EFAC',
                  borderRadius: '2px',
                  padding: '14px 20px',
                  color: '#166534',
                  fontFamily: 'Barlow, sans-serif',
                  fontWeight: '600',
                  marginBottom: '24px',
                  fontSize: '14px',
                }}>
                  ✅ Pesan berhasil dikirim! Kami akan menghubungi Anda segera.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                  marginBottom: '20px',
                }}>
                  <div>
                    <label style={labelStyle}>Nama Lengkap</label>
                    <input
                      name="name" type="text" value={form.name}
                      onChange={handleChange} required
                      placeholder="Budi Santoso"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#C4956A'}
                      onBlur={e => e.target.style.borderColor = '#EDD5BA'}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input
                      name="email" type="email" value={form.email}
                      onChange={handleChange} required
                      placeholder="budi@email.com"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#C4956A'}
                      onBlur={e => e.target.style.borderColor = '#EDD5BA'}
                    />
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                  marginBottom: '20px',
                }}>
                  <div>
                    <label style={labelStyle}>No. Telepon</label>
                    <input
                      name="phone" type="tel" value={form.phone}
                      onChange={handleChange}
                      placeholder="+62 8xx-xxxx-xxxx"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#C4956A'}
                      onBlur={e => e.target.style.borderColor = '#EDD5BA'}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Layanan</label>
                    <select
                      name="service" value={form.service}
                      onChange={handleChange}
                      style={{ ...inputStyle, cursor: 'pointer' }}
                      onFocus={e => e.target.style.borderColor = '#C4956A'}
                      onBlur={e => e.target.style.borderColor = '#EDD5BA'}
                    >
                      <option value="">Pilih layanan...</option>
                      <option>Konstruksi Bangunan</option>
                      <option>Renovasi & Retrofit</option>
                      <option>Desain Interior</option>
                      <option>Manajemen Proyek</option>
                      <option>Konstruksi Baja</option>
                      <option>Konsultasi Teknis</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '28px' }}>
                  <label style={labelStyle}>Pesan / Deskripsi Proyek</label>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange} required rows={5}
                    placeholder="Ceritakan proyek Anda: lokasi, luas, anggaran, target selesai, dll."
                    style={{
                      ...inputStyle,
                      resize: 'vertical',
                      minHeight: '130px',
                    }}
                    onFocus={e => e.target.style.borderColor = '#C4956A'}
                    onBlur={e => e.target.style.borderColor = '#EDD5BA'}
                  />
                </div>

                <button type="submit" style={{
                  width: '100%',
                  backgroundColor: '#2C1810',
                  color: '#FFFFFF',
                  padding: '16px',
                  border: 'none',
                  borderRadius: '2px',
                  fontFamily: 'Barlow, sans-serif',
                  fontWeight: '700',
                  fontSize: '14px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                  onMouseEnter={e => e.target.style.backgroundColor = '#4A2518'}
                  onMouseLeave={e => e.target.style.backgroundColor = '#2C1810'}
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>

          <style>{`
            @media (max-width: 768px) {
              div[style*="grid-template-columns: 1fr 1.5fr"] {
                grid-template-columns: 1fr !important;
                gap: 40px !important;
              }
              div[style*="grid-template-columns: 1fr 1fr"] {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </div>
      </section>

      {/* Google Maps placeholder */}
      <section>
        <div style={{
          height: '350px',
          background: 'linear-gradient(135deg, #EDD5BA, #FAF5EF)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '12px',
        }}>
          <span style={{ fontSize: '48px' }}>📍</span>
          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '20px', color: '#2C1810', fontWeight: '600',
          }}>Jl. Konstruksi No. 12, Bandung</p>
          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" style={{
            color: '#C4956A', fontFamily: 'Barlow, sans-serif',
            fontWeight: '600', fontSize: '14px', letterSpacing: '1px',
            textDecoration: 'none', borderBottom: '1px solid #C4956A',
          }}>Buka di Google Maps →</a>
        </div>
      </section>
    </>
  );
}