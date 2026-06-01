/**
 * pages/About.jsx
 * ===============
 * About page — tells the story of Bookly.
 * Sections: Hero, Mission, Stats, Team, Values
 */
 
function About() {
  const stats = [
    { number: '10,000+', label: 'Books Available' },
    { number: '5,000+', label: 'Happy Readers' },
    { number: '500+', label: 'Authors' },
    { number: '50+', label: 'Categories' },
  ]
 
  const team = [
    { name: 'Sarah Johnson', role: 'Founder & CEO', emoji: '👩‍💼', bio: 'Book lover with 10+ years in publishing.' },
    { name: 'David Chen', role: 'Head of Curation', emoji: '👨‍🏫', bio: 'Former librarian, expert in literature.' },
    { name: 'Priya Sharma', role: 'Tech Lead', emoji: '👩‍💻', bio: 'Full-stack developer, built Bookly from scratch.' },
    { name: 'Marcus Lee', role: 'Community Manager', emoji: '👨‍🎨', bio: 'Passionate about connecting readers.' },
  ]
 
  const values = [
    { icon: '📖', title: 'Knowledge First', desc: 'We believe every book has the power to change a life.' },
    { icon: '🌍', title: 'Accessible to All', desc: 'Books should be available to everyone, everywhere.' },
    { icon: '💡', title: 'Curated Quality', desc: 'Every book in our collection is handpicked for excellence.' },
    { icon: '🤝', title: 'Community Driven', desc: 'Our readers shape what we stock and recommend.' },
    { icon: '🔒', title: 'Trusted & Secure', desc: 'Your data and purchases are always protected.' },
    { icon: '⚡', title: 'Always Improving', desc: 'We ship updates every week based on your feedback.' },
  ]
 
  return (
    <div>
 
      {/* ── Hero ── */}
      <section style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
        padding: '80px 0',
        color: 'white',
        textAlign: 'center',
      }}>
        <div className="container">
          <span style={{ fontSize: '3rem' }}>📚</span>
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3rem)', marginTop: '1rem', lineHeight: 1.2 }}>
            About Bookly
          </h1>
          <p style={{ color: '#aaa', fontSize: '1.1rem', maxWidth: '560px', margin: '1rem auto 0', lineHeight: 1.8 }}>
            We're on a mission to make the world's best books accessible to every curious mind.
            Founded in 2020, Bookly has grown from a small collection to a thriving literary community.
          </p>
        </div>
      </section>
 
      {/* ── Stats ── */}
      <section style={{ background: '#fff', padding: '60px 0' }}>
        <div className="container">
          <div className="row g-4 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="col-6 col-md-3">
                <div style={{
                  padding: '2rem 1rem',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%)',
                  border: '1px solid #e8eeff',
                }}>
                  <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1a1a2e', lineHeight: 1 }}>
                    {stat.number}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '8px', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* ── Mission ── */}
      <section style={{ background: '#fafafa', padding: '60px 0' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span style={{
                background: '#fff0f1', color: '#e63946',
                padding: '4px 14px', borderRadius: '20px',
                fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '1px',
              }}>
                Our Mission
              </span>
              <h2 style={{ fontWeight: 800, fontSize: '2rem', color: '#1a1a2e', marginTop: '1rem', lineHeight: 1.3 }}>
                Making Reading a Joyful, Everyday Habit
              </h2>
              <p style={{ color: '#666', lineHeight: 1.9, marginTop: '1rem' }}>
                At Bookly, we curate the finest books across every genre — from timeless classics to cutting-edge
                non-fiction. We believe that reading is not just a hobby; it's a superpower that sharpens your mind,
                expands your empathy, and opens doors to new worlds.
              </p>
              <p style={{ color: '#666', lineHeight: 1.9 }}>
                Our platform is built for book lovers by book lovers. Every feature, every recommendation, every
                category has been designed with one goal: to help you find your next favourite book faster.
              </p>
            </div>
            <div className="col-lg-6">
              <div style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #e63946 100%)',
                borderRadius: '20px',
                padding: '3rem',
                color: 'white',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎯</div>
                <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Our Vision</h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, margin: 0 }}>
                  To be the world's most loved book discovery platform — where every reader finds exactly the
                  right book at exactly the right time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* ── Values ── */}
      <section style={{ background: 'white', padding: '60px 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontWeight: 800, fontSize: '2rem', color: '#1a1a2e' }}>What We Stand For</h2>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>The principles that guide everything we do</p>
          </div>
          <div className="row g-4">
            {values.map((v, i) => (
              <div key={i} className="col-md-4">
                <div style={{
                  padding: '1.75rem',
                  borderRadius: '14px',
                  border: '1px solid #f0f0f0',
                  height: '100%',
                  transition: 'all 0.25s',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.borderColor = '#e63946'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.borderColor = '#f0f0f0'
                  }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{v.icon}</div>
                  <h5 style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '0.5rem' }}>{v.title}</h5>
                  <p style={{ color: '#777', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* ── Team ── */}
      <section style={{ background: '#fafafa', padding: '60px 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontWeight: 800, fontSize: '2rem', color: '#1a1a2e' }}>Meet the Team</h2>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>The people behind Bookly</p>
          </div>
          <div className="row g-4 justify-content-center">
            {team.map((member, i) => (
              <div key={i} className="col-6 col-md-3">
                <div style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  height: '100%',
                }}>
                  <div style={{
                    width: '72px', height: '72px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1a1a2e, #e63946)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2rem', margin: '0 auto 1rem',
                  }}>
                    {member.emoji}
                  </div>
                  <h6 style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '4px' }}>{member.name}</h6>
                  <p style={{ color: '#e63946', fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px' }}>{member.role}</p>
                  <p style={{ color: '#888', fontSize: '0.8rem', lineHeight: 1.6, margin: 0 }}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #1a1a2e, #e63946)', padding: '60px 0', textAlign: 'center', color: 'white' }}>
        <div className="container">
          <h2 style={{ fontWeight: 800, fontSize: '2rem', marginBottom: '1rem' }}>
            Ready to Start Reading?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem' }}>
            Join thousands of readers who discover great books on Bookly every day.
          </p>
          <a href="/books" className="btn btn-lg px-5 py-3" style={{
            background: 'white', color: '#1a1a2e',
            borderRadius: '10px', fontWeight: 700, fontSize: '1rem',
            textDecoration: 'none',
          }}>
            Browse Books →
          </a>
        </div>
      </section>
 
    </div>
  )
}
 
export default About