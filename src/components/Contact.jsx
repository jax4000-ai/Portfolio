const Contact = () => {
  return (
    <section id="contact" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '40px 60px' }}>
      <h2 style={{ display: 'block', marginBottom: '15px' }}>Get In Touch</h2>
      <p style={{ fontSize: '1.1em', maxWidth: '600px', marginBottom: '30px', color: '#cbd5e1' }}>
        I'm always interested in hearing about new projects and opportunities.
      </p>
      
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '50px' }}>
        <div>
          <p style={{ color: '#94a3b8', marginBottom: '10px', fontSize: '0.9em', textTransform: 'uppercase', letterSpacing: '1px' }}>Email</p>
          <a href="mailto:jax4000@gmail.com" style={{ fontSize: '1.2em', color: '#0dd9ff', fontWeight: '600' }}>jax4000@gmail.com</a>
        </div>
        <div>
          <p style={{ color: '#94a3b8', marginBottom: '10px', fontSize: '0.9em', textTransform: 'uppercase', letterSpacing: '1px' }}>Phone</p>
          <a href="tel:(980)%20298-7731" style={{ fontSize: '1.2em', color: '#0dd9ff', fontWeight: '600' }}>(980) 298-7731</a>
        </div>
        <div>
          <p style={{ color: '#94a3b8', marginBottom: '10px', fontSize: '0.9em', textTransform: 'uppercase', letterSpacing: '1px' }}>Location</p>
          <p style={{ fontSize: '1.2em', color: '#cbd5e1', fontWeight: '600' }}>Charlotte, NC</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '50px' }}>
        <a href="https://www.linkedin.com/in/flora-kunjumon-09548977/" target="_blank" rel="noopener noreferrer">
          <button>LinkedIn</button>
        </a>
        <a href="https://github.com/jax4000-ai" target="_blank" rel="noopener noreferrer">
          <button>GitHub</button>
        </a>
      </div>

      <hr style={{ width: '100%', maxWidth: '600px', border: 'none', borderTop: '1px solid rgba(13, 217, 255, 0.2)', margin: '50px 0' }} />
      <p style={{ color: '#64748b', fontSize: '0.85em' }}>© 2026 Flora Kunjumon. All rights reserved.</p>
    </section>
  );
};

export default Contact;
