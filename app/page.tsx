import content from '../content.json'

interface ScheduleItem {
  time: string
  title: string
}

interface ContactInfo {
  email: string
  phone: string
}

interface Content {
  eventName: string
  tagline: string
  date: string
  time: string
  location: string
  highlights: string[]
  schedule: ScheduleItem[]
  applyUrl: string
  contact: ContactInfo
}

const c = content as Content

export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', color: '#1a1a1a' }}>
      {/* Hero */}
      <section
        style={{ backgroundColor: 'var(--color-primary)', color: '#fff', padding: '80px 16px 64px' }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '16px' }}>
            {c.eventName}
          </h1>
          {c.tagline && (
            <p style={{ fontSize: 'clamp(1rem, 3vw, 1.375rem)', opacity: 0.9, marginBottom: '32px' }}>
              {c.tagline}
            </p>
          )}
          {/* Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginBottom: '32px' }}>
            {c.date && (
              <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '8px 20px', borderRadius: '9999px', fontSize: '0.95rem', fontWeight: 600 }}>
                {c.date}
              </span>
            )}
            {c.time && (
              <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '8px 20px', borderRadius: '9999px', fontSize: '0.95rem', fontWeight: 600 }}>
                {c.time}
              </span>
            )}
            {c.location && (
              <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '8px 20px', borderRadius: '9999px', fontSize: '0.95rem', fontWeight: 600 }}>
                {c.location}
              </span>
            )}
          </div>
          {/* Highlights */}
          {c.highlights && c.highlights.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '40px' }}>
              {c.highlights.map((h, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: 'var(--color-accent)',
                    color: '#1a1a1a',
                    padding: '6px 18px',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
          )}
          {c.applyUrl && (
            <a
              href={c.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--color-accent)',
                color: '#1a1a1a',
                padding: '16px 40px',
                borderRadius: '9999px',
                fontWeight: 800,
                fontSize: '1.125rem',
                textDecoration: 'none',
              }}
            >
              지금 신청하기
            </a>
          )}
        </div>
      </section>

      {/* Schedule */}
      {c.schedule && c.schedule.length > 0 && (
        <section style={{ backgroundColor: '#f9fafb', padding: '64px 16px' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, textAlign: 'center', marginBottom: '40px', color: 'var(--color-primary)' }}>
              행사 일정
            </h2>
            <div style={{ position: 'relative' }}>
              {/* Timeline line */}
              <div
                style={{
                  position: 'absolute',
                  left: '72px',
                  top: 0,
                  bottom: 0,
                  width: '2px',
                  backgroundColor: 'var(--color-primary)',
                  opacity: 0.25,
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {c.schedule.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                    <div
                      style={{
                        minWidth: '64px',
                        textAlign: 'right',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        color: 'var(--color-primary)',
                        paddingTop: '2px',
                      }}
                    >
                      {item.time}
                    </div>
                    <div
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-accent)',
                        border: '3px solid var(--color-primary)',
                        marginTop: '2px',
                        flexShrink: 0,
                        zIndex: 1,
                        position: 'relative',
                      }}
                    />
                    <div
                      style={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '10px',
                        padding: '12px 20px',
                        flex: 1,
                        fontSize: '1rem',
                        fontWeight: 600,
                      }}
                    >
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {c.applyUrl && (
        <section style={{ backgroundColor: 'var(--color-primary)', padding: '64px 16px', textAlign: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
              지금 바로 참가 신청하세요
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '32px', fontSize: '1.05rem' }}>
              자리가 한정되어 있습니다. 놓치지 마세요!
            </p>
            <a
              href={c.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--color-accent)',
                color: '#1a1a1a',
                padding: '18px 48px',
                borderRadius: '9999px',
                fontWeight: 800,
                fontSize: '1.2rem',
                textDecoration: 'none',
              }}
            >
              참가 신청하기
            </a>
          </div>
        </section>
      )}

      {/* Contact */}
      {(c.contact?.email || c.contact?.phone) && (
        <section style={{ padding: '48px 16px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', color: 'var(--color-primary)' }}>
              문의
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
              {c.contact.email && (
                <a
                  href={`mailto:${c.contact.email}`}
                  style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600, fontSize: '1rem' }}
                >
                  {c.contact.email}
                </a>
              )}
              {c.contact.phone && (
                <span style={{ color: '#374151', fontWeight: 600, fontSize: '1rem' }}>
                  {c.contact.phone}
                </span>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#111827',
          color: 'rgba(255,255,255,0.5)',
          textAlign: 'center',
          padding: '24px 16px',
          fontSize: '0.85rem',
        }}
      >
        <p>
          {c.eventName} &copy; {new Date().getFullYear()}
        </p>
        <p style={{ marginTop: '4px', fontSize: '0.78rem' }}>
          Powered by{' '}
          <a href="https://smartact.kr" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>
            스마택트
          </a>
        </p>
      </footer>
    </main>
  )
}
