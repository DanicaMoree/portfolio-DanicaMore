export const profile = {
  name: 'Danica More',
  role: 'Estudiante de Ingeniería Informática (4.º año)',
  focus: 'Desarrolladora en formación, con interés en frontend y backend.',
  summary: 'Estudio Ingeniería Informática en la FIUBA y busco mi primera experiencia en tecnología. Participé en proyectos académicos en equipo, rotando entre distintas tareas.',
  interests: 'Me interesan el frontend y el backend, y quiero seguir aprendiendo.',
  email: 'danicamore4@gmail.com',
  github: 'https://github.com/DanicaMoree',
  linkedin: 'https://www.linkedin.com/in/danica-more-b58584274/',
  cv: '', // '/cv.pdf'
  skills: {
    Lenguajes: ['Java', 'JavaScript', 'Python', 'C', 'C++', 'Rust', 'Elixir'],
    'Web y backend': ['HTML', 'CSS', 'Spring Boot', 'Thymeleaf', 'API REST', 'React'],
    'Bases de datos': ['PostgreSQL', 'H2'],
    Herramientas: ['Git', 'GitHub', 'Docker', 'JUnit', 'Cucumber'],
  },
  education: [
    'Ingeniería Informática, FIUBA (4.º año)',
    'Desarrollo Web Full Stack, Fundación Pescar (en curso)',
  ],
};
export const projects = [
  {
    title: 'GameMatch',
    status: 'En desarrollo',
    problem: 'Ayuda a un grupo a decidir a qué jugar según dónde está, cuántos son y sus preferencias.',
    contribution: 'Desarrollé el registro y acceso de bares y la calificación de juegos, trabajé en el rediseño de la interfaz y escribí pruebas automatizadas.',
    stack: ['Java', 'Spring Boot', 'Thymeleaf', 'JavaScript', 'CSS'],
  },
  {
    title: 'LiveCom',
    problem: 'Chat en tiempo real con conversaciones privadas y grupales, y entrega de mensajes pendientes.',
    stack: ['Elixir', 'React', 'WebSocket'],
  },
  {
    title: 'PSA Marketing',
    problem: 'Gestiona campañas y contactos comerciales para medir qué resultados genera cada campaña.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'API REST', 'Cucumber'],
  },
];