const Projects = () => {
  const projects = [
    {
      title: 'High-Scale Checkout Microservices',
      description: 'Engineered Java/Spring Boot microservices managing 50k+ RPS during peak retail windows with 99.9% uptime. Implemented bulkhead and circuit breaker patterns.',
      tech: ['Java', 'Spring Boot', 'Reactive', 'GCP Pub/Sub']
    },
    {
      title: 'Distributed Order Management System',
      description: 'Designed complex order-splitting algorithm with asynchronous inventory locking and dead-letter retry logic ensuring 100% message delivery across 2000+ stores.',
      tech: ['Java', 'Kafka', 'PostgreSQL', 'BigQuery']
    },
    {
      title: 'Real-time Release Automation Pipeline',
      description: 'Built event-driven release pipeline with Slack Events API, WebSockets, and GenAI agents for intelligent deployment decisions. Reduced manual effort by 80%.',
      tech: ['Python', 'React', 'LangChain', 'PostgreSQL', 'GraphQL']
    },
    {
      title: 'API Gateway & Event Consistency',
      description: 'Designed Apigee API proxies and Kafka event streaming with Avro Schema Registry for payment systems, improving accuracy to sub-second latency.',
      tech: ['Apigee', 'Kafka', 'Java', 'PostgreSQL']
    },
    {
      title: 'Citi Promo Disclosure Engine',
      description: 'High-throughput disclosure service in Java integrated with BigQuery for tracking, reducing customer inquiries by 600k annually.',
      tech: ['Java', 'React', 'BigQuery', 'Docker']
    },
    {
      title: 'GraphQL Pricing & Fulfillment Service',
      description: 'Scalable GraphQL schema for e-commerce APIs handling 2B+ customer interactions annually with real-time pricing and fulfillment integration.',
      tech: ['GraphQL', 'Java', 'BigQuery', 'Kubernetes']
    }
  ];

  return (
    <section id="projects" style={{ padding: '40px 60px' }}>
      <h2>Featured Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '15px', marginTop: '20px' }}>
        {projects.map((project, idx) => (
          <div key={idx} style={{
            background: 'rgba(13, 217, 255, 0.05)',
            border: '2px solid rgba(13, 217, 255, 0.2)',
            padding: '25px',
            borderRadius: '8px',
            transition: 'all 0.3s ease'
          }}>
            <h3 style={{ color: '#0dd9ff', marginBottom: '12px', fontSize: '1.2em' }}>{project.title}</h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6', marginBottom: '15px' }}>{project.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '15px' }}>
              {project.tech.map((tech, i) => (
                <span key={i} style={{
                  fontSize: '0.85em',
                  background: 'rgba(13, 217, 255, 0.1)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  color: '#0dd9ff',
                  fontWeight: '500',
                  border: '1px solid rgba(13, 217, 255, 0.2)'
                }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
