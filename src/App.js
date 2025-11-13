import React from "react";

function App() {
  const [activeSection, setActiveSection] = React.useState('home');

  const skills = ['React', 'JavaScript', 'Python', 'Node.js', 'CSS', 'HTML', 'Git', 'MongoDB'];
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack web application with React frontend and Node.js backend',
      tech: ['React', 'Node.js', 'MongoDB'],
      link: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Responsive task tracker with drag-and-drop functionality',
      tech: ['JavaScript', 'CSS', 'LocalStorage'],
      link: '#'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Real-time weather app using external APIs',
      tech: ['React', 'API Integration', 'CSS'],
      link: '#'
    }
  ];

  const styles = {
    container: {
      fontFamily: 'Arial, sans-serif',
      margin: 0,
      padding: 0,
      backgroundColor: '#f8f9fa'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem 0',
      textAlign: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    nav: {
      backgroundColor: '#343a40',
      padding: '1rem 0',
      textAlign: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    navButton: {
      background: 'none',
      border: 'none',
      color: 'white',
      padding: '0.5rem 1.5rem',
      margin: '0 0.5rem',
      cursor: 'pointer',
      borderRadius: '4px',
      transition: 'background-color 0.3s'
    },
    activeNavButton: {
      backgroundColor: '#007bff'
    },
    section: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '3rem 2rem'
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1rem',
      marginTop: '2rem'
    },
    skillCard: {
      backgroundColor: 'white',
      padding: '1rem',
      borderRadius: '8px',
      textAlign: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      border: '2px solid #e9ecef',
      transition: 'transform 0.3s'
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      marginTop: '2rem'
    },
    projectCard: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s'
    },
    techTag: {
      display: 'inline-block',
      backgroundColor: '#e9ecef',
      padding: '0.25rem 0.75rem',
      borderRadius: '20px',
      fontSize: '0.8rem',
      margin: '0.25rem',
      color: '#495057'
    },
    button: {
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '1rem',
      marginTop: '1rem',
      transition: 'background-color 0.3s'
    },
    footer: {
      backgroundColor: '#343a40',
      color: 'white',
      textAlign: 'center',
      padding: '2rem 0',
      marginTop: '3rem'
    }
  };

  const renderHome = () => (
    React.createElement('div', { style: styles.section },
      React.createElement('h2', null, 'Welcome to My Portfolio'),
      React.createElement('p', { style: { fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '2rem' } },
        'I am a passionate full-stack developer with expertise in modern web technologies. '
        + 'I love creating innovative solutions and bringing ideas to life through code.'
      ),
      React.createElement('div', { style: { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' } },
        React.createElement('button', {
          style: styles.button,
          onClick: () => setActiveSection('projects')
        }, 'View My Work'),
        React.createElement('button', {
          style: { ...styles.button, backgroundColor: '#28a745' },
          onClick: () => setActiveSection('contact')
        }, 'Get In Touch')
      )
    )
  );

  const renderAbout = () => (
    React.createElement('div', { style: styles.section },
      React.createElement('h2', null, 'About Me'),
      React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'center' } },
        React.createElement('div', { style: { backgroundColor: '#ddd', height: '200px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
          'Photo Placeholder'
        ),
        React.createElement('div', null,
          React.createElement('p', { style: { lineHeight: '1.6', marginBottom: '1rem' } },
            'I am a dedicated full-stack developer with 3+ years of experience in creating '
            + 'dynamic web applications. My journey in programming started with curiosity '
            + 'and has evolved into a passion for solving complex problems.'
          ),
          React.createElement('p', { style: { lineHeight: '1.6' } },
            'When I\'m not coding, you can find me exploring new technologies, contributing '
            + 'to open-source projects, or enjoying outdoor activities.'
          )
        )
      )
    )
  );

  const renderSkills = () => (
    React.createElement('div', { style: styles.section },
      React.createElement('h2', null, 'Skills & Technologies'),
      React.createElement('div', { style: styles.skillsGrid },
        skills.map(skill =>
          React.createElement('div', {
            key: skill,
            style: styles.skillCard,
            onMouseEnter: (e) => e.target.style.transform = 'translateY(-5px)',
            onMouseLeave: (e) => e.target.style.transform = 'translateY(0)'
          },
            React.createElement('h4', { style: { margin: '0', color: '#343a40' } }, skill)
          )
        )
      )
    )
  );

  const renderProjects = () => (
    React.createElement('div', { style: styles.section },
      React.createElement('h2', null, 'Featured Projects'),
      React.createElement('div', { style: styles.projectsGrid },
        projects.map(project =>
          React.createElement('div', {
            key: project.id,
            style: styles.projectCard,
            onMouseEnter: (e) => e.target.style.transform = 'translateY(-5px)',
            onMouseLeave: (e) => e.target.style.transform = 'translateY(0)'
          },
            React.createElement('h3', { style: { marginTop: 0, color: '#343a40' } }, project.title),
            React.createElement('p', { style: { color: '#666', lineHeight: '1.5' } }, project.description),
            React.createElement('div', { style: { margin: '1rem 0' } },
              project.tech.map(tech =>
                React.createElement('span', { key: tech, style: styles.techTag }, tech)
              )
            ),
            React.createElement('button', {
              style: styles.button,
              onClick: () => console.log('Opening project:', project.title)
            }, 'View Project')
          )
        )
      )
    )
  );

  const renderContact = () => (
    React.createElement('div', { style: styles.section },
      React.createElement('h2', null, 'Get In Touch'),
      React.createElement('div', { style: { maxWidth: '600px', margin: '0 auto' } },
        React.createElement('p', { style: { textAlign: 'center', fontSize: '1.1rem', marginBottom: '2rem' } },
          'I\'m always interested in new opportunities and collaborations. '
          + 'Let\'s connect and discuss how we can work together!'
        ),
        React.createElement('div', { style: { display: 'grid', gap: '1rem' } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '1rem' } },
            React.createElement('strong', null, 'Email:'),
            React.createElement('span', null, 'your.email@example.com')
          ),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '1rem' } },
            React.createElement('strong', null, 'LinkedIn:'),
            React.createElement('a', { href: '#', style: { color: '#007bff', textDecoration: 'none' } }, 'linkedin.com/in/yourprofile')
          ),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '1rem' } },
            React.createElement('strong', null, 'GitHub:'),
            React.createElement('a', { href: '#', style: { color: '#007bff', textDecoration: 'none' } }, 'github.com/yourusername')
          )
        ),
        React.createElement('div', { style: { textAlign: 'center', marginTop: '2rem' } },
          React.createElement('button', {
            style: { ...styles.button, fontSize: '1.1rem', padding: '1rem 2rem' },
            onClick: () => console.log('Opening email client')
          }, 'Send Message')
        )
      )
    )
  );

  const renderSection = () => {
    switch(activeSection) {
      case 'home': return renderHome();
      case 'about': return renderAbout();
      case 'skills': return renderSkills();
      case 'projects': return renderProjects();
      case 'contact': return renderContact();
      default: return renderHome();
    }
  };

  return React.createElement('div', { style: styles.container },
    React.createElement('header', { style: styles.header },
      React.createElement('h1', { style: { margin: 0, fontSize: '3rem' } }, 'John Doe'),
      React.createElement('p', { style: { margin: '0.5rem 0 0 0', fontSize: '1.3rem', opacity: 0.9 } }, 'Full-Stack Developer')
    ),
    React.createElement('nav', { style: styles.nav },
      ['home', 'about', 'skills', 'projects', 'contact'].map(section =>
        React.createElement('button', {
          key: section,
          style: {
            ...styles.navButton,
            ...(activeSection === section ? styles.activeNavButton : {})
          },
          onClick: () => setActiveSection(section),
          onMouseEnter: (e) => {
            if (activeSection !== section) {
              e.target.style.backgroundColor = '#495057';
            }
          },
          onMouseLeave: (e) => {
            if (activeSection !== section) {
              e.target.style.backgroundColor = 'transparent';
            }
          }
        }, section.charAt(0).toUpperCase() + section.slice(1))
      )
    ),
    React.createElement('main', null, renderSection()),
    React.createElement('footer', { style: styles.footer },
      React.createElement('p', null, '© 2024 John Doe. All rights reserved.')
    )
  );
}

export default App;