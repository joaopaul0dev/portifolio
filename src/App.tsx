import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
} from 'lucide-react'
import { useGSAP } from '@gsap/react'
import { Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import LetterGlitch from './components/LetterGlitch'
import TechText from './components/TechText'
import { gsap, ScrollTrigger } from './lib/animations'
import './App.css'

const email = 'joaopaulomedeiros2021@gmail.com'
const github = 'https://github.com/joaopaul0dev'
const linkedin =
  'https://www.linkedin.com/in/jo%C3%A3o-paulo-de-medeiros-8692a7388'
const instagram = 'https://www.instagram.com/joaopaul0dev/'

const pageTitles: Record<string, string> = {
  '/': 'João Paulo de Medeiros Neto | Desenvolvedor Back-end & Fullstack',
  '/sobre': 'Sobre | João Paulo de Medeiros Neto',
  '/projetos': 'Projetos | João Paulo de Medeiros Neto',
  '/pesquisa': 'Pesquisa | João Paulo de Medeiros Neto',
  '/contato': 'Contato | João Paulo de Medeiros Neto',
}

type Project = {
  id: string
  title: string
  stack: string[]
  description: string
  visual?: 'financial' | 'books'
  image?: string
  imageAlt?: string
  imageSrcSet?: string
  width?: number
  height?: number
}

const projectImageSizes =
  '(max-width: 700px) calc(100vw - 2rem), (max-width: 1180px) 42vw, 430px'

const projects = [
  {
    id: 'projeto-financeiro',
    title: 'ControleFinanceiroCLI',
    stack: ['C#', '.NET', 'POO', 'LINQ', 'JSON'],
    description:
      'Aplicação de linha de comando em C# puro para controle de entradas e saídas, estruturada em camadas (Models/Services), com filtros e resumos financeiros via LINQ e persistência local em JSON.',
    visual: 'financial',
  },
  {
    id: 'projeto-api-rest',
    title: 'API-REST2.0',
    stack: ['Node.js', 'Express', 'Sequelize', 'MariaDB', 'JWT', 'Docker'],
    description:
      'API REST full-stack com autenticação JWT, upload de imagens, modelagem relacional com Sequelize e deploy em servidor Linux (AWS EC2) com Docker.',
    image: '/img/optimized/api-rest-800.webp',
    imageSrcSet:
      '/img/optimized/api-rest-480.webp 480w, /img/optimized/api-rest-640.webp 640w, /img/optimized/api-rest-800.webp 800w, /img/optimized/api-rest-1400.webp 1400w',
    imageAlt: 'Interface de teste de uma API REST com endpoints e resposta JSON.',
    width: 1400,
    height: 683,
  },
  {
    id: 'projeto-rox',
    title: 'Landing Page ROX BJJ Planalto',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SEO'],
    description:
      'Site institucional responsivo desenvolvido sem frameworks para foco em performance, SEO técnico (JSON-LD, sitemap.xml, robots.txt) e conversão de alunos via WhatsApp.',
    image: '/img/optimized/rox-800.webp',
    imageSrcSet:
      '/img/optimized/rox-480.webp 480w, /img/optimized/rox-640.webp 640w, /img/optimized/rox-800.webp 800w, /img/optimized/rox-1400.webp 1400w',
    imageAlt: 'Página inicial do site institucional ROX BJJ Planalto.',
    width: 1400,
    height: 756,
  },
  {
    id: 'projeto-certificados',
    title: 'Automação de Certificados eSTEAMuLab',
    stack: ['Google Apps Script', 'JavaScript', 'Tailwind CSS'],
    description:
      'Sistema automatizado de controle de presença via QR Code, geração dinâmica de certificados e envio em lote por e-mail para oficinas e eventos do laboratório.',
    image: '/img/optimized/certificados-planilha-800.webp',
    imageSrcSet:
      '/img/optimized/certificados-planilha-480.webp 480w, /img/optimized/certificados-planilha-640.webp 640w, /img/optimized/certificados-planilha-800.webp 800w, /img/optimized/certificados-planilha-1500.webp 1500w',
    imageAlt:
      'Planilha de presença e painel de automação de certificados do eSTEAMuLab.',
    width: 1500,
    height: 823,
  },
  {
    id: 'projeto-poo-ts',
    title: 'Projeto-Pratico-POO-TS',
    stack: ['TypeScript', 'JavaScript', 'POO'],
    description:
      'Aplicação web para cadastro e gerenciamento de livros aplicando conceitos de Programação Orientada a Objetos no front-end.',
    visual: 'books',
  },
] satisfies Project[]

const stacks = [
  {
    title: 'Back-end',
    technologies: ['C#', '.NET', 'ASP.NET Core', 'Node.js', 'Express'],
  },
  {
    title: 'Banco de Dados',
    technologies: [
      'SQL',
      'MariaDB',
      'MySQL',
      'Entity Framework Core',
      'Sequelize',
    ],
  },
  {
    title: 'Front-end & Ferramentas',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Git',
      'GitHub',
      'Docker',
      'Linux',
    ],
  },
]

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="sobre" element={<AboutPage />} />
        <Route path="projetos" element={<ProjectsPage />} />
        <Route path="pesquisa" element={<ResearchPage />} />
        <Route path="contato" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  )
}

function SiteLayout() {
  const { pathname, hash } = useLocation()
  const rootRef = useRef<HTMLDivElement>(null)
  const transitionRef = useRef<HTMLDivElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    document.title =
      pageTitles[pathname] ?? 'João Paulo de Medeiros Neto | Portfólio'

    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      })
      return
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  useGSAP(
    () => {
      const isFirstRender = previousPath.current === pathname
      previousPath.current = pathname
      const media = gsap.matchMedia()

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const pageElements = gsap.utils.toArray<HTMLElement>(
          '[data-enter]',
          rootRef.current,
        )
        const timeline = gsap.timeline()

        if (isFirstRender) {
          timeline.fromTo(
            pageElements,
            {
              autoAlpha: 0,
              y: 42,
              scale: 0.94,
              filter: 'blur(10px)',
              clipPath: 'inset(0 0 100% 0)',
            },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              clipPath: 'inset(0 0 0% 0)',
              duration: 1,
              stagger: 0.14,
              ease: 'power4.out',
            },
          )
        } else if (transitionRef.current) {
          timeline
            .set(transitionRef.current, {
              transformOrigin: 'left center',
              scaleX: 0,
              scaleY: 1,
            })
            .to(transitionRef.current, {
              scaleX: 1,
              duration: 0.42,
              ease: 'power2.inOut',
            })
            .fromTo(
              pageElements,
              { autoAlpha: 0, y: 14 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.42,
                stagger: 0.08,
                ease: 'power2.out',
              },
              '>-0.06',
            )
            .to(transitionRef.current, {
              scaleX: 0,
              transformOrigin: 'right center',
              duration: 0.5,
              ease: 'power2.inOut',
            })
        }

        gsap.utils
          .toArray<HTMLElement>('[data-reveal]', rootRef.current)
          .forEach((element) => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, y: 26 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: element,
                  start: 'top 88%',
                  once: true,
                },
              },
            )
          })

        return () => {
          ScrollTrigger.getAll().forEach((trigger) => {
            const triggerElement = trigger.trigger
            if (
              triggerElement instanceof Element &&
              rootRef.current?.contains(triggerElement)
            ) {
              trigger.kill()
            }
          })
        }
      })

      return () => media.revert()
    },
    { scope: rootRef, dependencies: [pathname], revertOnUpdate: true },
  )

  return (
    <div className="site-shell" ref={rootRef}>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className="site-header">
        <div className="header-inner">
          <Link className="wordmark" to="/" aria-label="João Paulo, início">
            João Paulo <span>de Medeiros Neto</span>
          </Link>
          <nav aria-label="Navegação principal">
            <NavLink to="/" end>
              Início
            </NavLink>
            <NavLink to="/sobre">Sobre</NavLink>
            <NavLink to="/projetos">Projetos</NavLink>
            <NavLink to="/pesquisa">Pesquisa</NavLink>
            <NavLink to="/contato">Contato</NavLink>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <Outlet />
      </main>

      <footer className="site-footer">
        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <div className="page-width wrap footer-contact-inner">
            <div className="footer-contact-copy">
              <p className="section-kicker">Contato</p>
              <h2 id="footer-contact-title">Tem algum projeto em mente?</h2>
              <p>Vamos nos conectar e criar algo juntos.</p>
              <a className="footer-email" href={`mailto:${email}`}>
                <Mail aria-hidden="true" size={18} />
                {email}
              </a>
            </div>
            <div className="footer-socials" aria-labelledby="footer-social-title">
              <h3 id="footer-social-title">Redes sociais</h3>
              <div className="footer-social-links">
                <a href={instagram} target="_blank" rel="noreferrer">
                  <InstagramIcon />
                  Instagram
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon />
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="footer-bottom">
          <div className="page-width wrap footer-inner">
            <span>João Paulo de Medeiros Neto</span>
            <span>Desenvolvimento de software · Natal, RN</span>
          </div>
        </div>
      </footer>

      <div className="page-transition" ref={transitionRef} aria-hidden="true" />
    </div>
  )
}

function HomePage() {
  const [showGlitch, setShowGlitch] = useState(false)

  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const desktopViewport = window.matchMedia('(min-width: 760px)')
    const updateEffect = () => {
      setShowGlitch(!motionPreference.matches && desktopViewport.matches)
    }

    updateEffect()
    motionPreference.addEventListener('change', updateEffect)
    desktopViewport.addEventListener('change', updateEffect)

    return () => {
      motionPreference.removeEventListener('change', updateEffect)
      desktopViewport.removeEventListener('change', updateEffect)
    }
  }, [])

  return (
    <>
      <section
        className="hero"
        id="inicio"
        aria-labelledby="hero-title"
        data-signature="hero"
      >
        <div className="hero-background" aria-hidden="true">
          {showGlitch && (
            <LetterGlitch
              className="hero-glitch"
              glitchColors={['#819486', '#9bab9c']}
              baseColor="#91a193"
              backgroundColor="#0d1310"
              fontSize={18}
              dpr={1}
              speed={0.22}
              density={0.28}
              baseOpacity={0.12}
              glitchAmount={0.18}
              interactive={false}
              clickEffect="none"
              flow={0.12}
              edgeFade={0.18}
              centerFade={0.2}
            />
          )}
        </div>

        <div className="hero-content page-width wrap" data-enter>
          <p className="hero-kicker">Portfólio · Desenvolvedor de software</p>
          <h1 id="hero-title" className="hero-name">
            <span className="visually-hidden">João Paulo de Medeiros Neto</span>
            <span
              className="hero-name-line hero-name-line-primary"
              aria-hidden="true"
            >
              <TechText
                className="hero-tech-text"
                text="João Paulo de"
                fontFamily='"Geist Variable", Inter, ui-sans-serif, system-ui, sans-serif'
                fontWeight={540}
                fontSize={132}
                letterSpacing={-0.075}
                color="#eff2ee"
                accentColor="#c3d1c2"
                align="left"
                reach={110}
                softness={0.75}
                selection={false}
                labels={false}
                draggable={false}
                sweep={false}
                clickKick={false}
                intro="type"
                introDuration={1.3}
                style={{ width: '100%', height: '100%' }}
              />
            </span>
            <span
              className="hero-name-line hero-name-line-secondary"
              aria-hidden="true"
            >
              <TechText
                className="hero-tech-text"
                text="Medeiros Neto"
                fontFamily='"Geist Variable", Inter, ui-sans-serif, system-ui, sans-serif'
                fontWeight={540}
                fontSize={132}
                letterSpacing={-0.075}
                color="#b6c4b8"
                accentColor="#c3d1c2"
                align="left"
                reach={110}
                softness={0.75}
                selection={false}
                labels={false}
                draggable={false}
                sweep={false}
                clickKick={false}
                intro="type"
                introDuration={1.3}
                style={{ width: '100%', height: '100%' }}
              />
            </span>
          </h1>
          <div className="hero-role-row">
            <p className="hero-role">
              Desenvolvedor Back-end &amp; Fullstack | BTI na UFRN
            </p>
            <p className="hero-location">
              <MapPin aria-hidden="true" size={15} />
              Natal, RN
            </p>
          </div>
          <p className="hero-summary">
            Desenvolvimento web e back-end com C#, SQL e JavaScript.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projetos">
              Conheça meus projetos
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <a className="button button-secondary" href={`mailto:${email}`}>
              <Mail aria-hidden="true" size={17} />
              Enviar e-mail
            </a>
          </div>
        </div>

        <Link className="hero-scroll" to="/sobre">
          <span>Conheça minha trajetória</span>
          <ArrowDown aria-hidden="true" size={16} />
        </Link>
        <span className="hero-index" aria-hidden="true">
          Natal, RN · Brasil
        </span>
      </section>

      <section className="section about-section home-about" data-reveal>
        <div className="page-width wrap section-grid">
          <div className="section-heading">
            <p className="section-kicker">Sobre</p>
            <h2>Do dado à tela.</h2>
          </div>
          <div className="about-copy">
            <p>
              Estudante de Tecnologia da Informação na UFRN e pesquisador
              PIBIC. Construo aplicações web e serviços com código claro,
              dados relacionais e documentação acessível.
            </p>
            <Link className="text-link" to="/sobre">
              Saiba mais sobre mim
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section featured-section home-featured" data-reveal>
        <div className="page-width wrap">
          <div className="section-heading section-heading-wide">
            <p className="section-kicker">Projeto em destaque</p>
            <h2>API de suporte.</h2>
          </div>
          <FeaturedProject />
          <Link className="text-link all-projects-link" to="/projetos">
            Explorar todos os projetos
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>

      <ProjectGallery />
    </>
  )
}

function AboutPage() {
  return (
    <div className="route-page">
      <PageIntro
        eyebrow="Sobre mim"
        title="Do dado à tela."
        description="Tecnologia, curiosidade e atenção aos detalhes em cada etapa do desenvolvimento."
      />

      <section className="section about-section" data-reveal>
        <div className="page-width wrap section-grid">
          <div className="section-heading">
            <h2>Minha trajetória.</h2>
          </div>
          <div className="about-copy">
            <p>
              Estudante do Bacharelado em Tecnologia da Informação (BTI) no
              IMD/UFRN e pesquisador PIBIC no eSTEAMuLab. Foco em
              desenvolvimento web e back-end com C# (.NET/ASP.NET Core), SQL,
              Node.js, HTML, CSS e JavaScript, utilizando Git e GitHub no dia
              a dia.
            </p>
            <p className="about-aside">
              Interesse em construir aplicações web e serviços com código
              claro, dados relacionais e documentação acessível.
            </p>
          </div>
        </div>
      </section>

      <section className="section stack-section" data-reveal>
        <div className="page-width wrap">
          <div className="section-heading section-heading-wide">
            <p className="section-kicker">Ferramentas</p>
            <h2>Tecnologias em uso.</h2>
          </div>
          <div className="stack-groups">
            {stacks.map((group) => (
              <div className="stack-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section practice-section" data-reveal>
        <div className="page-width wrap section-grid">
          <div className="section-heading">
            <h2>Serviços e interfaces.</h2>
          </div>
          <div className="practice-copy">
            <p>
              Dos endpoints CRUD e da documentação Swagger do{' '}
              <Link to="/projetos#projeto-chamados">SistemaChamadosAPI</Link> à
              autenticação JWT da{' '}
              <Link to="/projetos#projeto-api-rest">API-REST2.0</Link> e às
              páginas responsivas da{' '}
              <Link to="/projetos#projeto-rox">Landing Page ROX BJJ Planalto</Link>,
              os projetos percorrem serviços, persistência de dados e entrega
              web.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function ProjectsPage() {
  return (
    <div className="route-page">
      <PageIntro
        eyebrow="Projetos selecionados"
        title="Do terminal ao navegador."
        description="Aplicações, serviços e experiências web que transformam ideias em soluções."
      />

      <section className="section featured-section" id="projeto-chamados" data-reveal>
        <div className="page-width wrap">
          <div className="section-heading section-heading-wide">
            <p className="section-kicker">C# · ASP.NET Core</p>
            <h2>API de suporte.</h2>
          </div>
          <FeaturedProject />
        </div>
      </section>

      <ProjectGallery />
    </div>
  )
}

function ProjectGallery() {
  return (
    <section className="section projects-section" data-reveal>
      <div className="page-width wrap">
        <div className="section-heading section-heading-wide">
          <p className="section-kicker">Outros trabalhos</p>
          <h2>Projetos recentes.</h2>
        </div>
        <ol className="project-list">
          {projects.map((project) => (
            <li key={project.id}>
              <article className="project-row" id={project.id}>
                <ProjectVisual project={project} />
                <div className="project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <TechnologyList technologies={project.stack} />
                  <a
                    className="text-link"
                    href={`${github}?tab=repositories`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver código no GitHub
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ResearchPage() {
  return (
    <div className="route-page">
      <PageIntro
        eyebrow="Pesquisa & reconhecimento"
        title="Aprender, investigar, compartilhar."
        description="Minha trajetória acadêmica conecta tecnologia, educação e colaboração."
      />

      <section className="section research-section" data-reveal>
        <div className="page-width wrap">
          <div className="section-heading section-heading-wide">
            <h2>Reconhecimentos &amp; Pesquisa.</h2>
          </div>
          <div className="research-list">
            <article>
              <h3>Ctrl+E 2026</h3>
              <p>
                2x 1º Lugar na Mostra de REDs e em Minicursos/Oficinas; co-chair
                da Sessão 04 de artigos completos.
              </p>
            </article>
            <article>
              <h3>Artigos e submissões</h3>
              <p>
                Artigo “Torre de Desafios” (Ctrl+E 2026), submissão ao CICT
                2026 sobre auditoria técnica de Objetos de Aprendizagem e
                submissão internacional ao SITE 2027.
              </p>
            </article>
            <article>
              <h3>Pesquisa PIBIC</h3>
              <p>
                Pesquisador PIBIC (CNPq) no eSTEAMuLab / IMD / UFRN, no
                projeto eSTEAMulAR.
              </p>
            </article>
          </div>
          <p className="research-context">
            Contexto acadêmico complementar: eSTEAMuLab e IoT.
          </p>
        </div>
      </section>
    </div>
  )
}

function ContactPage() {
  return (
    <div className="route-page contact-page">
      <PageIntro
        eyebrow="Contato"
        title="Vamos conversar?"
        description="Disponível para conversar sobre oportunidades de Back-end e Fullstack em Natal, RN."
      />
      <section className="contact-section" data-reveal>
        <div className="page-width wrap contact-inner">
          <div>
            <p className="section-kicker">Entre em contato</p>
            <h2>Uma boa conversa pode ser o começo de um ótimo projeto.</h2>
            <p>
              Fale comigo por e-mail ou conheça meus projetos e contribuições
              no GitHub.
            </p>
          </div>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${email}`}>
              <Mail aria-hidden="true" size={17} />
              Enviar e-mail
            </a>
            <a
              className="text-link"
              href={github}
              target="_blank"
              rel="noreferrer"
            >
              Abrir GitHub
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="page-intro page-width wrap" data-enter>
      <p className="section-kicker">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro-description">{description}</p>
    </section>
  )
}

function FeaturedProject() {
  return (
    <article
      className="featured-project"
      aria-labelledby="featured-project-title"
    >
      <div className="featured-visual">
        <img
          src="/img/optimized/chamados-800.webp"
          srcSet="/img/optimized/chamados-480.webp 480w, /img/optimized/chamados-640.webp 640w, /img/optimized/chamados-800.webp 800w, /img/optimized/chamados-1400.webp 1400w"
          sizes="(max-width: 700px) calc(100vw - 2rem), (max-width: 1180px) 52vw, 680px"
          alt="Documentação Swagger da API SistemaChamadosAPI, com operações para chamados."
          width="1400"
          height="750"
          loading="lazy"
        />
      </div>
      <div className="featured-copy">
        <h3 id="featured-project-title">SistemaChamadosAPI</h3>
        <p>
          API RESTful completa (CRUD) para gerenciamento de chamados de suporte,
          com persistência relacional, migrations via EF Core, documentação
          Swagger e script de consultas SQL (queries.sql).
        </p>
        <TechnologyList
          technologies={[
            'C#',
            'ASP.NET Core',
            'Entity Framework Core',
            'MariaDB',
            'SQL',
            'Swagger',
          ]}
        />
        <a
          className="text-link"
          href={`${github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
        >
          Ver código no GitHub
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </div>
    </article>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  const visualLabel =
    project.visual === 'financial'
      ? 'Prévia visual do ControleFinanceiroCLI com entradas, saídas, filtros e resumo financeiro.'
      : 'Prévia visual do Projeto-Pratico-POO-TS com cadastro e gerenciamento de livros.'

  return (
    <div
      className="project-visual"
      data-subject={project.title}
      role={!project.image ? 'img' : undefined}
      aria-label={!project.image ? visualLabel : undefined}
    >
      {project.image ? (
        <img
          src={project.image}
          srcSet={project.imageSrcSet}
          sizes={projectImageSizes}
          alt={project.imageAlt}
          width={project.width}
          height={project.height}
          loading="lazy"
        />
      ) : project.visual === 'financial' ? (
        <FinancialPreview />
      ) : (
        <BooksPreview />
      )}
    </div>
  )
}

function FinancialPreview() {
  return (
    <div className="project-preview financial-preview" aria-hidden="true">
      <div className="preview-topbar">
        <span>ControleFinanceiroCLI</span>
        <span>C# · .NET</span>
      </div>
      <div className="financial-content">
        <div className="financial-heading">
          <strong>Resumo financeiro</strong>
          <span>LINQ</span>
        </div>
        <div className="financial-cards">
          <div className="financial-card">
            <span>Entradas</span>
            <i />
          </div>
          <div className="financial-card">
            <span>Saídas</span>
            <i />
          </div>
        </div>
        <div className="financial-filters">
          <span>Filtros</span>
          <span>Por período</span>
        </div>
      </div>
    </div>
  )
}

function BooksPreview() {
  return (
    <div className="project-preview books-preview" aria-hidden="true">
      <div className="preview-topbar">
        <span>Projeto-Pratico-POO-TS</span>
        <span>TypeScript</span>
      </div>
      <div className="books-content">
        <div className="books-heading">
          <strong>Cadastro de livros</strong>
          <span>Novo livro</span>
        </div>
        <div className="books-list">
          {Array.from({ length: 3 }, (_, index) => (
            <div className="book-row" key={index}>
              <i />
              <span>
                <i />
                <i />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function InstagramIcon() {
  return (
    <svg
      className="footer-social-icon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      className="footer-social-icon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="8" cy="8" r="1.25" fill="currentColor" />
      <path
        d="M7 11v6m4-6v6m0-3.5c0-1.5.9-2.5 2.3-2.5s2.2.9 2.2 2.5V17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TechnologyList({ technologies }: { technologies: string[] }) {
  return (
    <ul className="technology-list" aria-label="Tecnologias">
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  )
}

export default App
