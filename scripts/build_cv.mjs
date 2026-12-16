// Build the CV as a formal black-and-white PDF in Spanish:
//   cv/Italo-Sinisi-CV-ES.pdf
//
// Requires Node and Playwright (npm i playwright). Run from the repo root:
//   node scripts/build_cv.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const b64 = (p) => readFileSync(join(root, p)).toString('base64');
const FONT_SANS = b64('cv/fonts/Inter.woff2');
const FONT_SERIF = b64('cv/fonts/SourceSerif4.woff2');
const PHOTO = b64('assets/profile-photo.jpg');

const CONTACT = {
  phone: '+51 977 170 609',
  email: 'sinisiquintanaitalo@gmail.com',
  linkedin: 'linkedin.com/in/italo-fabio-sinisi-quintana',
  github: 'github.com/ItaloFabioSinisiQ',
};

const CV = {
  es: {
    file: 'Italo-Sinisi-CV-ES.pdf',
    lang: 'es',
    title: 'Desarrollador Full Stack y Analista de Datos',
    location: 'Lima, Perú · GMT-5 · Disponible para remoto',
    summaryTitle: 'Perfil',
    summary:
      'Desarrollador Full Stack y Analista de Datos con más de 5 años de experiencia en software y datos. Diseño, construyo y opero plataformas en producción para logística de última milla, fuerza de ventas e inteligencia de negocios, desde backends en Python y PostgreSQL hasta clientes en React y React Native, integraciones con ERP y CI/CD. Diseño cada sistema a partir de la métrica de negocio que debe mejorar y la mido en producción.',
    resultsTitle: 'Resultados destacados',
    results: [
      ['7% → 1%', 'rechazo de pedidos'],
      ['+15%', 'conversión de ventas'],
      ['−18%', 'pérdidas por impago'],
      ['80%', 'reportes automatizados'],
    ],
    experienceTitle: 'Experiencia',
    experience: [
      {
        role: 'Full Stack Developer, Inteligencia de Negocios',
        org: 'Distribuidora de consumo masivo',
        dates: 'Dic 2025 – Actualidad',
        bullets: [
          'Diseño, construyo, despliego y opero las plataformas internas del área de BI con Python, FastAPI, PostgreSQL, React y React Native.',
          'Plataforma de reparto de última milla y liquidación de rutas: redujo la tasa de rechazo de pedidos <b>de 7% a 1%</b> y dio control GPS de la flota en tiempo real.',
          'Sistema de ventas de campo para un proveedor de internet por fibra óptica: el vendedor registra la venta desde el celular y la supervisión la sigue, valida y exporta desde un panel web con mapa, asistencia y rondas. Reemplazó planillas de cálculo y papeleo manual.',
          'Tableros comerciales en línea con datos en vivo del ERP (ventas, stock, cuentas por cobrar, rechazos y primer pedido), con vistas por rol para supervisores y vendedores, y un tablero del canal de telecomunicaciones.',
          'Reportes comerciales diarios automáticos por WhatsApp, con formato por destinatario y panel de control de entregas, para 225 combinaciones de supervisor y categoría, en reemplazo de un proceso manual.',
          'Plataformas internas: portal de documentación técnica con tres roles y publicación automática desde el repositorio, auditoría de uso de los doce sistemas internos con resumen por WhatsApp y catálogo de recursos según el rol de cada persona.',
          'Introduje despliegues con Docker, CI/CD con GitHub Actions, mutation testing y despliegues automatizados con backup y rollback (unos 15 s de interrupción). Reduje una consulta crítica de 4.9 s a 7 ms.',
        ],
      },
      {
        role: 'Analista de Datos de Call Center',
        org: 'UBYCALL · cuenta de Pizza Hut Perú',
        dates: 'Feb 2023 – Nov 2024',
        bullets: [
          'Aumenté la conversión de televentas en <b>15%</b> con análisis de KPIs y del comportamiento de los clientes.',
          'Automaticé el <b>80%</b> de los reportes manuales con Python y SQL; construí dashboards gerenciales en Power BI.',
          'Supervisé un equipo de agentes y mejoré los procesos de televenta a partir de datos de desempeño.',
        ],
      },
      {
        role: 'Analista Financiero',
        org: 'Alfin Banco',
        dates: 'Mar 2022 – Dic 2022',
        bullets: [
          'Desarrollé modelos de scoring de riesgo crediticio que redujeron las pérdidas por impago en <b>18%</b>.',
          'Construí un pipeline ETL automatizado que procesa más de <b>100,000 transacciones al día</b>, y dashboards de clientes en Power BI.',
        ],
      },
      {
        role: 'Asistente Administrativo (prácticas)',
        org: 'Gestión Inmobiliaria Pacífico',
        dates: 'May 2021 – Mar 2022',
        bullets: [
          'Reestructuré bases de datos internas con SQL y construí reportes en Power BI que redujeron el tiempo dedicado a tareas administrativas.',
        ],
      },
    ],
    projectsTitle: 'Proyectos destacados',
    projects: [
      ['Reparto y flota', 'Reparto de última milla, rastreo de flota y liquidación de rutas', 'FastAPI · PostgreSQL · React · React Native'],
      ['Fuerza de ventas', 'Fuerza de ventas multicanal con auditoría GPS y sincronización offline', 'FastAPI · PostgreSQL · React Native · React'],
      ['Reportes por WhatsApp', 'Bot de reportes de preventa por WhatsApp que reemplazó un proceso manual', 'Python · FastAPI · Playwright · Node.js'],
      ['Asistencia facial', 'Reconocimiento facial on-premise para unos 500 trabajadores, con antisuplantación y lectura de placas', 'Python · FastAPI · ONNX Runtime'],
      ['QR dinámicos y leads', 'Consola que genera códigos QR dinámicos, capta leads con formularios propios y automatiza el contacto por WhatsApp'],
    ],
    skillsTitle: 'Habilidades',
    skills: [
      ['Lenguajes', 'Python, TypeScript, JavaScript, SQL, Rust'],
      ['Backend', 'Python, FastAPI, SQLAlchemy, Alembic, Pydantic, Node.js, Express, Prisma, APIs REST, JWT'],
      ['Frontend', 'TypeScript, React, Next.js, Vite, Tailwind CSS, Leaflet, MapLibre, Recharts'],
      ['Móvil', 'React Native, Expo, sincronización offline-first, almacenamiento cifrado, GPS en segundo plano'],
      ['Datos y BI', 'PostgreSQL, SQL Server, pipelines ETL, integración con ERP, Pandas, scikit-learn, Power BI'],
      ['DevOps', 'Docker, Nginx, Linux, GitHub Actions, pytest, Jest, Vitest, Playwright'],
    ],
    educationTitle: 'Educación y certificaciones',
    education: [
      ['Ingeniería de Sistemas Computacionales', 'Universidad Privada del Norte (UPN) · en curso'],
      ['Técnico en Administración de Obras de Construcción Civil', 'SENCICO'],
      ['Microsoft Certified: Power BI Data Analyst Associate (PL-300)', 'Microsoft'],
      ['Certified ScrumMaster (CSM)', 'Scrum Alliance'],
      ['Certificación Genesys Cloud', 'Genesys'],
      ['Python, Análisis de Datos, SQL y APIs REST', 'EDTEAM'],
    ],
    languagesTitle: 'Idiomas',
    languages: 'Español (nativo)',
  },
};

const css = `
@font-face { font-family: 'Inter'; src: url(data:font/woff2;base64,${FONT_SANS}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: 'Source Serif'; src: url(data:font/woff2;base64,${FONT_SERIF}) format('woff2'); font-weight: 200 900; }
@page { size: A4; margin: 16mm 17mm 15mm 17mm; }
:root { --ink: #000; --ink2: #3a3a3a; --rule: #000; }
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Source Serif', Georgia, serif; font-size: 10pt; line-height: 1.42; color: var(--ink); }
a { color: inherit; text-decoration: none; }
header { display: flex; align-items: center; gap: 6mm; padding-bottom: 4mm; border-bottom: 0.9pt solid var(--rule); }
header img { width: 24mm; height: 24mm; border-radius: 50%; object-fit: cover; filter: grayscale(1) contrast(1.05); }
h1 { font-weight: 600; font-size: 22pt; line-height: 1.1; margin: 0 0 1.2mm; letter-spacing: 0.3pt; text-transform: uppercase; }
.title { font-size: 11.5pt; margin: 0 0 1.8mm; }
.contact { font-family: 'Inter', sans-serif; color: var(--ink2); font-size: 8.4pt; display: flex; flex-wrap: wrap; column-gap: 2.6mm; margin-top: 0.5mm; }
.contact span + span::before { content: '|'; margin-right: 2.6mm; color: #9a9a9a; }
section { margin-top: 5mm; }
h2 { break-after: avoid; font-size: 10.5pt; font-weight: 600; letter-spacing: 1.4pt; text-transform: uppercase; margin: 0 0 2.4mm; padding-bottom: 1mm; border-bottom: 0.6pt solid var(--rule); }
.summary { margin: 0; }
.job { margin-bottom: 3.4mm; break-inside: avoid; }
.job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
.job-head .role { font-weight: 600; font-size: 10.5pt; }
.job-head .dates { font-size: 9.5pt; white-space: nowrap; }
.org { color: var(--ink2); margin-bottom: 1mm; }
ul { margin: 0; padding-left: 4.5mm; }
li { margin: 0 0 0.8mm; }
li::marker { color: var(--ink); }
li b, .summary b { font-weight: 600; }
.projects, .skills, .education { break-inside: avoid; }
.grid { display: grid; grid-template-columns: 38mm 1fr; column-gap: 4mm; row-gap: 1.2mm; }
.grid .k { font-weight: 600; }
.projects .v .tech { color: var(--ink2); }
.edu { display: grid; grid-template-columns: 1fr auto; column-gap: 4mm; row-gap: 1mm; }
.edu .v { color: var(--ink2); text-align: right; }
`;

const esc = (s) => s.replace(/&(?!amp;)/g, '&amp;');

function render(c) {
  const line = (items) => `<div class="contact">${items.map((x) => `<span>${x}</span>`).join('')}</div>`;
  const contact = line([
    c.location,
    CONTACT.phone,
    `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`,
  ]) + line([
    `<a href="https://www.${CONTACT.linkedin}/">${CONTACT.linkedin}</a>`,
    `<a href="https://${CONTACT.github}">${CONTACT.github}</a>`,
  ]);
  const jobs = c.experience.map((j) => `
    <div class="job">
      <div class="job-head"><span class="role">${esc(j.role)}</span><span class="dates">${j.dates}</span></div>
      <div class="org">${esc(j.org)}</div>
      <ul>${j.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
    </div>`).join('');
  return `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>Italo Fabio Sinisi Quintana — CV</title><style>${css}</style></head><body>
  <header>
    <img src="data:image/jpeg;base64,${PHOTO}" alt="">
    <div>
      <h1>Italo Fabio Sinisi Quintana</h1>
      <p class="title">${esc(c.title)}</p>
      ${contact}
    </div>
  </header>
  <section><h2>${c.summaryTitle}</h2><p class="summary">${c.summary}</p></section>
  <section><h2>${c.experienceTitle}</h2>${jobs}</section>
  <section class="projects"><h2>${c.projectsTitle}</h2><div class="grid">${c.projects.map(([n, d, t]) => `<div class="k">${n}</div><div class="v">${d}${t ? ` · <span class="tech">${t}</span>` : ''}</div>`).join('')}</div></section>
  <section class="skills"><h2>${c.skillsTitle}</h2><div class="grid">${c.skills.map(([k, v]) => `<div class="k">${k}</div><div class="v">${v}</div>`).join('')}</div></section>
  <section class="education"><h2>${c.educationTitle}</h2><div class="edu">${c.education.map(([k, v]) => `<div class="k">${k}</div><div class="v">${v}</div>`).join('')}</div></section>
  <section><h2>${c.languagesTitle}</h2><div>${c.languages}</div></section>
</body></html>`;
}

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage();
for (const c of Object.values(CV)) {
  await page.setContent(render(c), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: join(root, 'cv', c.file), format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('wrote cv/' + c.file);
}
await browser.close();
