import React, { useContext } from 'react'
import './experience.css'
import { AppContextPanel } from '../../App'
const Experience = () => {
  const { language, SetLaguange } = useContext(AppContextPanel)
  return (
    <section id="experience">
      <h5>{language === "es" ? "Experiencia adquirida" : "Experience"}</h5>
      <h2>{language === "es" ? "Mi experiencia" : "My Work Experience"}</h2>
      <div className="container experience__container">
        <div className="experience__job" id="exp-utp">
          <div className="SpaceRowAround">
            <h2>
              <a href="https://www.utp.edu.pe/">UTP (Universidad Tecnológica del Perú)</a>
            </h2>
            <h5 className="text-light">{language === "es" ? "Sept.2025 - Actual" : "Sept.2025 - Present"}</h5>
          </div>
          <h5 className="text-light">AI Engineer</h5>
          <div className="gridSeparated">
            <div>
              <h3 className="TextSubTititle">{language === "es" ? "Funciones" : `What I've done`}</h3>
              <p className="text-light">
                Stack: React, TypeScript, Python, FastAPI, LangChain, LangGraph, Google Vertex AI · AWS Bedrock (Knowledge Bases, Nova Pro, Guardrails), Lambda, Step Functions, API Gateway, SQS, DynamoDB, S3, Aurora Serverless v2 · Azure Functions, Service Bus, Blob Storage, Graph API · LLMs: Claude, Gemini, GPT
              </p>
            </div>
            <p id="exp-utp-multi-agent">
              •{" "}
              {language === "es"
                ? "Primero diseñé y desarrollé un sistema multiagente modular (LangChain, LangGraph) que automatiza el diseño de cursos virtuales: agentes especializados de planificación, generación de contenido, control de calidad y verificación de veracidad y alineación curricular."
                : "First designed and built a modular multi-agent system (LangChain, LangGraph) that automates virtual course design: specialized agents for planning, content generation, quality control, and fact-checking and curriculum alignment."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Luego, en equipo, construimos sobre ese sistema una plataforma web en producción: revisión humana con observaciones, aprobaciones y versionado, editores de documentos y presentaciones, roles y permisos por curso, colas de generación, reportes y avance en tiempo real. Trabajé en el backend en Python y el frontend en React con TypeScript, sobre AWS serverless y event-driven (Step Functions, Lambda, SQS, DynamoDB, WebSocket), desplegado con CDK."
                : "Then, as a team, we built a web platform on top of that system, now in production: human review with comments, approvals and versioning, document and slide editors, per-course roles and permissions, generation queues, reports and real-time progress. I worked on the Python backend and the React + TypeScript frontend, on serverless, event-driven AWS (Step Functions, Lambda, SQS, DynamoDB, WebSocket), deployed with CDK."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Desarrollé un MVP de chatbot de atención estudiantil con RAG serverless en AWS (Bedrock Knowledge Bases + Aurora pgvector, Lambda, SQS) y Guardrails para filtrado de contenido y detección de PII."
                : "Built an MVP student-support chatbot with serverless RAG on AWS (Bedrock Knowledge Bases + Aurora pgvector, Lambda, SQS) and Guardrails for content filtering and PII detection."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Desarrollé un prototipo MVP de asistente de reuniones con IA: agente de Microsoft Teams sobre Azure Functions y Graph API que transcribe, resume y genera actas automáticamente."
                : "Built an MVP prototype of an AI meeting assistant: a Microsoft Teams agent on Azure Functions and Graph API that transcribes, summarizes and drafts meeting minutes automatically."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Actué como puente entre negocio y tecnología: levanté procesos con las áreas usuarias, los traduje en soluciones de IA, evalué LLMs (Claude, GPT, Gemini) por costo, calidad y latencia, y validé PoCs con usuarios y stakeholders."
                : "Acted as a bridge between business and technology: mapped processes with user areas, translated them into AI solutions, evaluated LLMs (Claude, GPT, Gemini) on cost, quality and latency, and validated PoCs with users and stakeholders."}
            </p>
          </div>
        </div>


        <div className="experience__job" id="exp-periferia">
          <div className="SpaceRowAround">
            <h2>
              <a href="https://periferiaitgroup.pe/">Periferia IT Group SAC</a>
            </h2>
            <h5 className="text-light">{language === "es" ? "May.2025 - Jul.2025" : "May.2025 - Jul.2025"}</h5>
          </div>
          <h5 className="text-light">{language === "es" ? "Desarrollador FullStack" : "FullStack Developer"}</h5>
          <div className="gridSeparated">
            <div>
              <h3 className="TextSubTititle">{language === "es" ? "Funciones" : `What I've done`}</h3>
            </div>
            <p>
              •{" "}
              {language === "es"
                ? "Colaboré en el desarrollo del sistema de matrículas universitarias para la UTP, cliente del proyecto liderado por Periferia IT Group."
                : "Contributed to building the university enrollment system for UTP, the client of the project led by Periferia IT Group."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Implementé APIs REST utilizando Node.js y NestJS."
                : "Implemented REST APIs using Node.js and NestJS."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Integré servicios cloud utilizando AWS, incluyendo funciones Lambda y DynamoDB junto con bases de datos como PostgreSQL."
                : "Integrated cloud services using AWS, including Lambda functions and DynamoDB alongside databases like PostgreSQL."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Desarrollé interfaces modernas con React, TypeScript y Vite."
                : "Developed modern interfaces with React, TypeScript and Vite."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Implementé pruebas unitarias con Jest, cumpliendo con estándares de calidad definidos por SonarQube en Azure DevOps."
                : "Implemented unit tests with Jest, meeting quality standards defined by SonarQube in Azure DevOps."}
            </p>
          </div>
        </div>

        <div className="experience__job" id="exp-idslatam">
          <div className="SpaceRowAround">
            <h2>
              <a href="https://www.idslatam.com/">IDS Latam S.A.C</a>
            </h2>
            <h5 className="text-light">{language === "es" ? "Mar.2025 - May.2025" : "Mar.2025 - May.2025"}</h5>
          </div>
          <h5 className="text-light">{language === "es" ? "Desarrollador FullStack" : "FullStack Developer"}</h5>
          <div className="gridSeparated">
            <div>
              <h3 className="TextSubTititle">{language === "es" ? "Funciones" : `What I've done`}</h3>
            </div>
            <p>
              •{" "}
              {language === "es"
                ? "Analicé y traduje requerimientos funcionales en soluciones técnicas eficientes."
                : "Analyzed and translated functional requirements into efficient technical solutions."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Diseñé, desarrollé y mantuve interfaces de usuario con React y TypeScript, garantizando la mejor experiencia de usuario."
                : "Designed, developed and maintained user interfaces with React and TypeScript, ensuring the best user experience."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Integré y consumí APIs REST con enfoque en rendimiento y seguridad."
                : "Integrated and consumed REST APIs with focus on performance and security."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Participé en la migración de aplicaciones basadas en JavaScript hacia arquitecturas modernas con React."
                : "Participated in migrating JavaScript-based applications to modern architectures with React."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Colaboré en la adopción de Micro-Frontends, promoviendo la modularidad y la independencia de componentes."
                : "Collaborated in the adoption of Micro-Frontends, promoting modularity and component independence."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Desarrollé servicios backend en .NET dentro de un entorno de microservicios."
                : "Developed backend services in .NET within a microservices environment."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Apoyé en la corrección de bugs y el mantenimiento de las aplicaciones existentes, además de construir reportes en Power BI."
                : "Helped fix bugs and maintain existing applications, and built reports in Power BI."}
            </p>
          </div>
        </div>

        <div className="experience__job" id="exp-radar365">
          <div className="SpaceRowAround">
            <h2>
              <a href="https://radar-365.com/">Radar 365</a>
            </h2>
            <h5 className="text-light">{language === "es" ? "May.2023 - Mar.2025" : "May.2023 - Mar.2025"}</h5>
          </div>
          <h5 className="text-light">{language === "es" ? "Desarrollador FullStack" : "FullStack Developer"}</h5>
          <div className="gridSeparated">
            <div>
              <h3 className="TextSubTititle">{language === "es" ? "Funciones" : `What I've done`}</h3>
            </div>
            <p>
              •{" "}
              {language === "es"
                ? "Implementé y mantuve APIs serverless en Node.js usando AWS Lambda y API Gateway para integrar aplicaciones móviles, plataformas web y otros servicios en la nube, gestionando más de 200 solicitudes diarias."
                : "Implemented and maintained serverless APIs in Node.js using AWS Lambda and API Gateway to integrate mobile applications, web platforms and other cloud services, managing over 200 daily requests."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Utilicé DynamoDB para reducir costos y lograr una mejor adaptabilidad a servicios AWS, pudiendo conectar Websockets fácilmente en los casos de uso que eran necesarios."
                : "Used DynamoDB to reduce costs and achieve better adaptability to AWS services, easily connecting Websockets in necessary use cases."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Implementé servicios AWS usando SAM y CloudFormation para acelerar la creación de servicios en dev, QA y prod."
                : "Implemented AWS services using SAM and CloudFormation to accelerate service creation in dev, QA and prod."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Desarrollé soluciones B2B empresariales para la gobernanza y distribución segura de datos entre compañías y/o más de 50 usuarios proveedores."
                : "Developed enterprise B2B solutions for governance and secure data distribution between companies and/or over 50 supplier users."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Migré aplicaciones de escritorio a la web utilizando React, TypeScript y JavaScript desplegando las aplicaciones con ayuda de AWS Amplify y SAM."
                : "Migrated desktop applications to the web using React, TypeScript and JavaScript, deploying applications with AWS Amplify and SAM."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Me guié de Figma diseñado por otros especialistas para crear la interfaz de usuario."
                : "Followed Figma designs created by other specialists to build the user interface."}
            </p>
            <p>
              •{" "}
              {language === "es"
                ? "Presenté y demostré nuevas funcionalidades ante el equipo y clientes internos, recogiendo feedback para iterar sobre los MVPs y pilotos hasta llevarlos a producción."
                : "Presented and demoed new features to the team and internal clients, gathering feedback to iterate on MVPs and pilots through to production."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience