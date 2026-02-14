const About = () => {
  const skills = [
    { category: 'Backend', items: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'PostgreSQL'] },
    { category: 'Frontend', items: ['React', 'JavaScript', 'TypeScript', 'HTML/CSS'] },
    { category: 'DevOps & Cloud', items: ['Docker', 'Kubernetes', 'GCP', 'GitHub Actions'] },
    { category: 'Databases', items: ['PostgreSQL', 'MongoDB', 'BigQuery', 'Redis'] }
  ];

  return (
    <section id="about" style={{ padding: '40px 60px' }}>
      <h2>About Me</h2>
      <p style={{ maxWidth: '700px', marginBottom: '30px', fontSize: '1.1em', lineHeight: '1.8', color: '#cbd5e1' }}>
        Full Stack Developer with extensive years building scalable systems using Java Spring Boot and React. 
        Specialized in high-performance backend architectures, modern frontend development, and cloud deployment.
        Passionate about clean code and solving complex architectural challenges.
      </p>
      
      <h3 style={{ fontSize: '1.8em', marginBottom: '25px' }}>Technical Skills</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
        {skills.map((skillGroup, idx) => (
          <div key={idx} style={{
            background: 'rgba(13, 217, 255, 0.05)',
            border: '2px solid rgba(13, 217, 255, 0.2)',
            padding: '25px',
            borderRadius: '8px',
            transition: 'all 0.3s ease'
          }}>
            <h4 style={{ color: '#0dd9ff', marginBottom: '15px', fontSize: '1.1em' }}>{skillGroup.category}</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {skillGroup.items.map((skill, i) => (
                <span key={i} style={{
                  background: 'rgba(13, 217, 255, 0.1)',
                  padding: '6px 12px',
                  borderRadius: '4px',
                  fontSize: '0.9em',
                  color: '#cbd5e1',
                  border: '1px solid rgba(13, 217, 255, 0.3)'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
