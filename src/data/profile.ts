// ÚNICA fuente de contenido del portfolio (Constitución §I).
// Para actualizar el sitio, editá este archivo; los componentes no tienen texto personal.
import avatar from '../assets/thiago.webp'
import type { Profile } from '../types'

export const profile: Profile = {
  name: 'Thiago Uriel Jatuf',
  firstName: 'Thiago',
  initials: 'TJ',
  roles: ['Desarrollador Full Stack', 'Backend con Java y Spring Boot', 'Frontend con Angular y React', 'Estudiante de Programación en la UTN'],
  tagline:
    'Construyo aplicaciones web de punta a punta: desde la API y la base de datos hasta la interfaz, y las llevo a producción con clientes reales.',
  location: 'Córdoba, Argentina',
  email: 'thiagojatuf@gmail.com',
  avatarUrl: avatar,
  available: true,
  socials: {
    github: 'https://github.com/412498-Jatuf',
    linkedin: 'https://www.linkedin.com/in/thiago-uriel-jatuf-b0b208364/',
    whatsapp: '5493512080666',
    whatsappMessage: '¡Hola Thiago! Vi tu portfolio y me gustaría hablar con vos.',
  },
  bio: [
    'Soy Thiago, desarrollador Full Stack de Córdoba y estudiante de la Tecnicatura Universitaria en Programación en la UTN FRC. Hace 3 años que me metí en el mundo del desarrollo y desde entonces no paré de aprender.',
    'Mi fuerte es el backend con Java y Spring Boot: diseño de APIs REST, arquitectura de microservicios, seguridad con JWT y testing. Del lado del frontend trabajo con Angular, TypeScript y React, y me encargo del deploy con Docker y pipelines de CI/CD.',
    'Lo que más disfruto es llevar un proyecto de punta a punta: entender lo que necesita el cliente, diseñar la solución, desarrollarla, testearla y ponerla en producción.',
  ],
  stats: [
    { value: '1', label: 'Proyecto en producción' },
    { value: '3', label: 'Años programando' },
    { value: '15+', label: 'Tecnologías' },
    { value: '10', label: 'Personas en mi mayor equipo Scrum' },
  ],
  interests: ['Arquitectura de software', 'Seguridad', 'IA aplicada al desarrollo', 'DevOps y deploy'],
  softSkills: ['Trabajo en equipo', 'Resolución de problemas', 'Comunicación con el cliente', 'Metodologías ágiles (Scrum)', 'Aprendizaje continuo'],
  education: [
    {
      period: '2023 - Presente',
      title: 'Tecnicatura Universitaria en Programación',
      institution: 'UTN - Facultad Regional Córdoba',
      description:
        'Formación en desarrollo de software: programación orientada a objetos, bases de datos, metodologías ágiles, arquitectura y desarrollo web full stack.',
    },
    {
      period: '2023 - Presente',
      title: 'Proyectos propios y freelance',
      institution: 'Aprendizaje autodidacta',
      description:
        'Desarrollo de aplicaciones reales para clientes, como el sistema de turnos de la barbería Il Magro, usando Java, Spring Boot, Angular, PostgreSQL y Docker.',
    },
  ],
  skills: [
    { name: 'Java', category: 'Backend' },
    { name: 'Spring Boot', category: 'Backend' },
    { name: 'APIs REST', category: 'Backend' },
    { name: 'Microservicios', category: 'Backend' },
    { name: 'JWT / Spring Security', category: 'Backend' },
    { name: 'C# / .NET', category: 'Backend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'JUnit / Mockito', category: 'Backend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'HTML / SCSS', category: 'Frontend' },
    { name: 'PostgreSQL', category: 'Bases de datos' },
    { name: 'MongoDB', category: 'Bases de datos' },
    { name: 'Redis', category: 'Bases de datos' },
    { name: 'Docker', category: 'DevOps y herramientas' },
    { name: 'Git / GitHub', category: 'DevOps y herramientas' },
    { name: 'CI/CD', category: 'DevOps y herramientas' },
    { name: 'Maven', category: 'DevOps y herramientas' },
    { name: 'Kafka', category: 'DevOps y herramientas' },
  ],
  projects: [
    {
      title: 'Barbería Il Magro',
      subtitle: 'Cliente real, en producción',
      description:
        'Web de turnos online para una barbería de Córdoba que manejaba todo a mano. Hoy la usan clientes reales todos los días.',
      highlights: [
        'Reserva de turnos en 3 pasos: servicio, día y horario',
        'Aviso de cada reserva al barbero por WhatsApp o mail',
        'Panel de administrador para gestionar turnos y abrir días y horarios',
        'Arquitectura en capas inspirada en DDD, tests unitarios y de integración',
      ],
      tags: ['Java 21', 'Spring Boot', 'Angular 21', 'PostgreSQL', 'Flyway', 'JUnit 5', 'Docker', 'Render'],
      category: 'Full Stack',
      featured: true,
      repoUrl: 'https://github.com/412498-Jatuf/barberia-Il-Magro',
      demoUrl: 'https://ilmagro.onrender.com/',
    },
    {
      title: 'AulaQuest',
      subtitle: 'Proyecto académico, UTN FRC',
      description:
        'Plataforma de e-learning gamificada desarrollada por un equipo de 10 personas con Scrum. Mi foco: el módulo de identidad y usuarios y el API Gateway.',
      highlights: [
        'API Gateway y Nginx como punto de entrada a los microservicios',
        'Autenticación con JWT, roles y permisos, login con Google (OAuth) y 2FA',
        'Gestión de cuentas: perfiles, emails secundarios y vinculación con proveedores Git',
        'Listado de sesiones activas con ubicación aproximada',
      ],
      tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Kafka', 'Nginx'],
      category: 'Full Stack',
      featured: true,
      demoUrl: 'https://aulaquest.marketplace-utn.tech/',
    },
  ],
}
