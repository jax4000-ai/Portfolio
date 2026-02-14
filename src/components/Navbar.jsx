const Navbar = () => {
  return (
    <div className="navbar" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '20px 40px',
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '2px solid rgba(13, 217, 255, 0.1)'
    }}>
      <h2 style={{ margin: 0, fontSize: '1.3em', color: '#0dd9ff', fontWeight: '700' }}>Flora Kunjumon</h2>
      <nav className="nav-links" style={{ 
        display: 'flex', 
        gap: '30px' 
      }}>
        <a href="#about" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.3s' }}>About</a>
        <a href="#experience" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.3s' }}>Experience</a>
        <a href="#projects" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.3s' }}>Projects</a>
        <a href="#contact" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.3s' }}>Contact</a>
      </nav>
    </div>
  );
};

export default Navbar;
