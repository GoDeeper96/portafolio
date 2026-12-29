
import './portfolio.css'

import tradde1 from '../../assets/tradde/Login.JPG'
import tradde2 from '../../assets/tradde/image2.svg'
import tradde3 from '../../assets/tradde/image3.svg'

import analytics1 from '../../assets/analytis/image1.svg'
import analytics2 from '../../assets/analytis/image2.svg'
import analytics3 from '../../assets/analytis/image3.svg'

import cubbo1 from '../../assets/cubbo/image1.svg'
import cubbo2 from '../../assets/cubbo/image2.svg'
import cubbo3 from '../../assets/cubbo/image3.svg'


import React, { useContext } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { AppContextPanel } from '../../App'
import ProjectTimeline from './projectTimeline'

const projectTimelines = {
  analytics: {
    duration: { es: 'Construido en 3 meses', en: 'Built in 3 months' },
    deployed: true,
    steps: [
      { es: 'Kickoff', en: 'Kickoff' },
      { es: 'Desarrollo', en: 'Development' },
      { es: 'Lanzamiento', en: 'Launch' },
    ],
  },
  tradde: {
    duration: { es: 'Construido en 1 año', en: 'Built in 1 year' },
    deployed: true,
    steps: [
      { es: 'Kickoff', en: 'Kickoff' },
      { es: 'Desarrollo', en: 'Development' },
      { es: 'Lanzamiento', en: 'Launch' },
    ],
  },
  cubbo: {
    deployed: false,
    steps: [
      { es: 'Kickoff', en: 'Kickoff' },
      { es: 'Desarrollo', en: 'Development' },
      { es: 'Pausado', en: 'Paused' },
    ],
  },
  multiAgent: {
    duration: { es: 'Primera etapa', en: 'First stage' },
    deployed: true,
    steps: [
      { es: 'Diseño arq.', en: 'Architecture' },
      { es: 'Prototipo', en: 'Prototype' },
      { es: 'Validación', en: 'Validation' },
      { es: 'Producción', en: 'Production' },
    ],
  },
  coursePlatform: {
    duration: { es: 'Segunda etapa · En curso', en: 'Second stage · Ongoing' },
    deployed: true,
    steps: [
      { es: 'Integración', en: 'Integration' },
      { es: 'Entorno QA', en: 'QA environment' },
      { es: 'Producción', en: 'Production' },
      { es: 'Mejora continua', en: 'Continuous improvement' },
    ],
  },
  meetingApp: {
    deployed: false,
    steps: [
      { es: 'Prototipo', en: 'Prototype' },
      { es: 'Agente Teams', en: 'Teams Agent' },
      { es: 'Validación', en: 'Validation' },
    ],
  },
}

const techPanels = {
  multiAgent: {
    label: { es: 'IA Generativa · Agentes', en: 'Generative AI · Agents' },
    stack: ['Python', 'LangGraph', 'LangChain', 'Gemini', 'Vertex AI', 'FastAPI', 'AWS Lambda', 'Step Functions'],
    features: {
      es: [
        'Agentes especializados de planificación y generación de contenido',
        'Agentes de control de calidad, veracidad y alineación curricular',
        'Genera a partir de los documentos base de cada curso',
        'Procesos largos orquestados con Step Functions',
      ],
      en: [
        'Specialized planning and content-generation agents',
        'Quality-control, fact-checking and curriculum-alignment agents',
        'Generates from the source documents of each course',
        'Long-running processes orchestrated with Step Functions',
      ],
    },
  },
  coursePlatform: {
    label: { es: 'Plataforma Web · AWS Serverless', en: 'Web Platform · AWS Serverless' },
    stack: ['React', 'TypeScript', 'Vite', 'Zustand', 'Tiptap', 'Python', 'AWS Lambda', 'API Gateway', 'WebSocket', 'DynamoDB', 'S3', 'Cognito', 'CDK'],
    features: {
      es: [
        'Revisión humana con observaciones, aprobaciones e historial de versiones',
        'Editores de documentos y presentaciones en el navegador',
        'Roles y permisos por curso, y avance en tiempo real',
        'Colas de generación con reintentos, reportes y descargas en Word y Excel',
      ],
      en: [
        'Human review with comments, approvals and version history',
        'In-browser document and slide editors',
        'Per-course roles and permissions, with real-time progress',
        'Generation queues with retries, reports, and Word and Excel exports',
      ],
    },
  },
  meetingApp: {
    label: { es: 'Prototipo MVP · Azure', en: 'MVP prototype · Azure' },
    stack: ['Python', 'Azure Functions', 'Microsoft Graph', 'MS Teams API', 'LLM'],
    features: {
      es: [
        'Transcripción y resumen automático de reuniones',
        'Generación de actas con LLMs',
        'Agente integrado a Microsoft Teams vía Graph API',
      ],
      en: [
        'Automatic meeting transcription and summaries',
        'LLM-drafted meeting minutes',
        'Agent integrated into Microsoft Teams via Graph API',
      ],
    },
  },
}

const TechPanel = ({ data, language }) => (
  <div className="portfolio__item-tech">
    <span className="portfolio__tech-label">{data.label[language]}</span>
    <div className="portfolio__tech-stack">
      {data.stack.map(t => (
        <span className="portfolio__tech-pill" key={t}>{t}</span>
      ))}
    </div>
    <ul className="portfolio__tech-features">
      {data.features[language].map(f => (
        <li key={f}>{f}</li>
      ))}
    </ul>
  </div>
)

const Portfolio = () => {
  const { language } = useContext(AppContextPanel)
  return (
    <section id='portfolio'>
      <h5>{language === 'es' ? 'Mis ultimos proyectos' : 'My last projects'}</h5>
      <h2>{language === 'es' ? 'Proyectos' : 'Projects'}</h2>

      <div className="container portfolio__container">

        <article className="portfolio__item" id="project-analytics">
          <div className="portfolio__item-media">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={true}
              className="mySwiper"
            >
              <SwiperSlide><img src={analytics1} alt="Analytics 1" /></SwiperSlide>
              <SwiperSlide><img src={analytics2} alt="Analytics 2" /></SwiperSlide>
              <SwiperSlide><img src={analytics3} alt="Analytics 3" /></SwiperSlide>
            </Swiper>
          </div>
          <div className="portfolio__item-body">
            <h3>Analytics</h3>
            <p>{language === 'es' ? 'B2B que permite estandarizar, visualizar y exportar gran cantidad de data a proveedores.' : 'B2B that allows to standarize, visualize and export big volumes of data to providers/users'}</p>
            <ProjectTimeline language={language} {...projectTimelines.analytics} />
          </div>
        </article>

        <article className="portfolio__item" id="project-tradde">
          <div className="portfolio__item-media">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={true}
              className="mySwiper"
            >
              <SwiperSlide><img src={tradde1} alt="Tradde 1" /></SwiperSlide>
              <SwiperSlide><img src={tradde2} alt="Tradde 2" /></SwiperSlide>
              <SwiperSlide><img src={tradde3} alt="Tradde 3" /></SwiperSlide>
            </Swiper>
          </div>
          <div className="portfolio__item-body">
            <h3>Tradde</h3>
            <p style={{ textAlign: 'justify' }}>
              {language === 'es'
                ? 'El proyecto más importante que lideré técnicamente en Radar 365. Plataforma web B2B de gestión de promociones que conecta múltiples apps web y móviles en entornos de prueba y producción. Diseñé e implementé las APIs serverless (AWS Lambda + API Gateway), el modelo de datos en DynamoDB y la interfaz en React/TypeScript — asegurando que los cambios en promociones se propagaran en tiempo real a través de WebSockets a todos los canales conectados.'
                : 'The most important project I technically led at Radar 365. A B2B promotions-management platform that connects multiple web and mobile apps across testing and production environments. I designed and built the serverless APIs (AWS Lambda + API Gateway), the DynamoDB data model and the React/TypeScript UI — ensuring promotion changes propagated in real time via WebSockets to all connected channels.'}
            </p>
            <ProjectTimeline language={language} {...projectTimelines.tradde} />
          </div>
        </article>

        <article className="portfolio__item" id="project-cubbo">
          <div className="portfolio__item-media">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={true}
              className="mySwiper"
            >
              <SwiperSlide><img src={cubbo1} alt="Cubbo 1" /></SwiperSlide>
              <SwiperSlide><img src={cubbo2} alt="Cubbo 2" /></SwiperSlide>
              <SwiperSlide><img src={cubbo3} alt="Cubbo 3" /></SwiperSlide>
            </Swiper>
          </div>
          <div className="portfolio__item-body">
            <h3>Cubbo</h3>
            <p style={{ textAlign: 'justify' }}>{language === 'es' ? 'B2B de reporteria avanzada que permite crear reportes con graficos personalizables, gestionar cargas pesadas con colas en segundo plano, notificaciones en tiempo real, y consultas de agregación en entornos de gran volumen de datos(BigData).' : 'B2B advanced reporting platform that allows creating reports with customizable charts, managing heavy loads with background queues, real-time notifications, and aggregation queries in high-volume data environments (Big Data).'}</p>
            <ProjectTimeline language={language} {...projectTimelines.cubbo} />
          </div>
        </article>

        <article className="portfolio__item portfolio__item--ai" id="project-multi-agent">
          <TechPanel data={techPanels.multiAgent} language={language} />
          <div className="portfolio__item-body">
            <h3>{language === 'es' ? 'Sistema multiagentes' : 'Multi-agent system'}</h3>
            <p style={{ textAlign: 'justify' }}>
              {language === 'es'
                ? 'Fue el punto de partida: un sistema multiagente modular que automatiza el diseño de cursos virtuales. Agentes especializados planifican, generan el contenido y revisan su calidad, veracidad y alineación curricular antes de que llegue a una persona. Más adelante se convirtió en el motor de la plataforma web.'
                : 'This was the starting point: a modular multi-agent system that automates virtual course design. Specialized agents plan, generate the content and check its quality, accuracy and curriculum alignment before it reaches a person. It later became the engine behind the web platform.'}
            </p>
            <ProjectTimeline language={language} {...projectTimelines.multiAgent} />
          </div>
        </article>

        <article className="portfolio__item portfolio__item--ai" id="project-course-platform">
          <TechPanel data={techPanels.coursePlatform} language={language} />
          <div className="portfolio__item-body">
            <h3>{language === 'es' ? 'Plataforma web de diseño de cursos' : 'Course design web platform'}</h3>
            <p style={{ textAlign: 'justify' }}>
              {language === 'es'
                ? 'Sobre el sistema multiagentes construimos en equipo una plataforma web human-in-the-loop, donde trabajé en arquitectura, backend y frontend. Los equipos generan el contenido con IA, lo editan en el navegador, dejan observaciones y aprueban cada versión. Hoy está en producción, con un entorno de QA separado y mejoras continuas a partir del feedback de los usuarios.'
                : 'On top of the multi-agent system, we built as a team a human-in-the-loop web platform, where I worked on architecture, backend and frontend. Teams generate content with AI, edit it in the browser, leave comments and approve each version. It is now in production, with a separate QA environment and continuous improvements based on user feedback.'}
            </p>
            <ProjectTimeline language={language} {...projectTimelines.coursePlatform} />
          </div>
        </article>

        <article className="portfolio__item portfolio__item--ai" id="project-meeting-app">
          <TechPanel data={techPanels.meetingApp} language={language} />
          <div className="portfolio__item-body">
            <h3>{language === 'es' ? 'App para escuchar reuniones' : 'Meeting listening app'}</h3>
            <p style={{ textAlign: 'justify' }}>
              {language === 'es'
                ? 'Prototipo MVP que escucha reuniones, las transcribe, genera resúmenes y redacta actas automáticamente con LLMs. Incluye un agente para Microsoft Teams sobre Azure Functions, integrado vía Graph API.'
                : 'MVP prototype that listens to meetings, transcribes them, generates summaries and drafts minutes automatically with LLMs. It includes a Microsoft Teams agent on Azure Functions, integrated via Graph API.'}
            </p>
            <ProjectTimeline language={language} {...projectTimelines.meetingApp} />
          </div>
        </article>

      </div>
    </section>
  )
}

export default Portfolio
