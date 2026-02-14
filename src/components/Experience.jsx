const Experience = () => {
  const experiences = [
    {
      company: 'The Home Depot, Inc.',
      location: 'Remote',
      position: 'Software Engineer II',
      achievements: [
        'High-Scale Microservices: Engineered Java/Spring Boot microservices managing 50k+ RPS with 99.9% uptime using bulkhead and circuit breaker patterns.',
        'Reactive Architecture: Led migration to Project Reactor (WebFlux) and GraphQL, reducing memory by 25% and p99 latency by 40ms.',
        'Distributed Order Management: Designed order-splitting algorithm with 100% message delivery across 2,000+ stores.',
        'Platform Productivity: Spearheaded pnpm monorepo migration for 50+ packages, reducing CI/CD build times by 30%.',
        'Data Engineering & SRE: Processed petabyte-scale BigQuery datasets, boosting recommendation precision by 15%.',
        'Slack-Based Release Automation: Built real-time event-driven pipeline with AI/ML agents, reducing manual effort by 80%.'
      ]
    },
    {
      company: 'Lowe\'s Companies, Inc.',
      location: 'Mooresville, NC',
      position: 'Associate Software Engineer',
      achievements: [
        'API Gateway Management: Designed Apigee proxies with OAuth2 and custom policies for enterprise platform.',
        'Event-Driven Consistency: Built Kafka producers/consumers with Avro Schema Registry, reducing discrepancies by 40%.',
        'Performance Tuning: Implemented Redis caching, achieving 15% latency reduction for high-traffic endpoints.',
        'Quality Engineering: Established JUnit 5 & Cucumber standards, reaching 90% test coverage.',
        'Data Analytics: Leveraged Python for system risk identification and API modernization.'
      ]
    },
    {
      company: 'Wells Fargo',
      location: 'Charlotte, NC',
      position: 'Engineering Analyst',
      achievements: [
        'FinTech Security & Compliance: Designed microservices with OAuth2/JWT and mTLS, ensuring SOX and GDPR compliance.',
        'DevOps Automation: Built containerized deployment pipelines via Docker, reducing errors by 15%.'
      ]
    }
  ];

  return (
    <section id="experience" style={{ padding: '40px 60px' }}>
      <h2>Experience</h2>
      <div style={{ marginTop: '20px' }}>
        {experiences.map((exp, idx) => (
          <div key={idx} style={{
            background: 'rgba(13, 217, 255, 0.05)',
            border: '2px solid rgba(13, 217, 255, 0.2)',
            padding: '30px',
            marginBottom: '15px',
            borderRadius: '8px',
            borderLeft: '4px solid #0dd9ff',
            transition: 'all 0.3s ease'
          }}>
            <div style={{ marginBottom: '15px' }}>
              <h3 style={{ color: '#0dd9ff', marginBottom: '8px', fontWeight: '700', fontSize: '1.3em' }}>{exp.position}</h3>
              <p style={{ color: '#cbd5e1', fontSize: '1em', marginBottom: '5px', fontWeight: '500' }}>{exp.company} • {exp.location}</p>
            </div>
            <ul style={{ listStyle: 'none', marginTop: '20px' }}>
              {exp.achievements.map((achievement, i) => (
                <li key={i} style={{
                  color: '#cbd5e1',
                  marginBottom: '12px',
                  paddingLeft: '20px',
                  position: 'relative',
                  lineHeight: '1.6'
                }}>
                  <span style={{ 
                    position: 'absolute', 
                    left: 0, 
                    color: '#0dd9ff',
                    fontWeight: 'bold'
                  }}>•</span>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
