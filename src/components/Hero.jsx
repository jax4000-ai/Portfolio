const Hero = () => {
  return (
    <section style={{ 
      minHeight: '85vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '40px 60px'
    }}>
      {/* Profile image - centered */}
      <img 
        src="/profile.jpeg" 
        alt="Flora Kunjumon" 
        style={{
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          objectFit: 'cover',
          boxShadow: '0 0 50px rgba(13, 217, 255, 0.4)',
          border: '3px solid rgba(13, 217, 255, 0.5)',
          marginBottom: '40px',
          zIndex: 2
        }}
      />
      
      {/* Title and subtitle - centered */}
      <div style={{ maxWidth: '700px', zIndex: 3 }} id="hero">
        <p style={{ 
          fontSize: '0.9em', 
          color: '#cbd5e1',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          fontWeight: '400',
          marginBottom: '10px'
        }}>
          FLORA KUNJUMON
        </p>
        <h1 style={{ fontSize: '4em', lineHeight: '1.1', marginBottom: '25px', textTransform: 'uppercase', letterSpacing: '1px' }}>Full Stack Developer</h1>
        <p style={{ 
          fontSize: '1.1em', 
          color: '#cbd5e1',
          maxWidth: '600px',
          lineHeight: '1.8',
          margin: '0 auto'
        }}>
          I build scalable backend systems with Spring Boot and modern frontend applications using React.
        </p>
      </div>
    </section>
  );
};

export default Hero;
