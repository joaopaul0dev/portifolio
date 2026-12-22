import { FaCss3Alt, FaDatabase, FaDocker, FaGithub, FaGitAlt, FaHtml5, FaLinux, FaReact } from 'react-icons/fa6'
import { SiDotnet, SiExpress, SiJavascript, SiMariadb, SiMysql, SiNodedotjs, SiSequelize, SiTypescript } from 'react-icons/si'
import { TbBrandCSharp } from 'react-icons/tb'
import LogoLoop, { type LogoItem } from './LogoLoop'

const logos: LogoItem[] = [
  {
    title: 'C#',
    node: <TbBrandCSharp size="1em" color="#9b4f96" aria-hidden="true" />,
  },
  {
    title: '.NET',
    node: <SiDotnet size="1em" color="#512bd4" aria-hidden="true" />,
  },
  {
    title: 'ASP.NET Core',
    node: <SiDotnet size="1em" color="#512bd4" aria-hidden="true" />,
  },
  {
    title: 'Node.js',
    node: <SiNodedotjs size="1em" color="#5fa04e" aria-hidden="true" />,
  },
  {
    title: 'Express',
    node: <SiExpress size="1em" color="#e8eee8" aria-hidden="true" />,
  },
  {
    title: 'SQL',
    node: <FaDatabase size="1em" color="#5b9bd5" aria-hidden="true" />,
  },
  {
    title: 'MariaDB',
    node: <SiMariadb size="1em" color="#c0765a" aria-hidden="true" />,
  },
  {
    title: 'MySQL',
    node: <SiMysql size="1em" color="#00758f" aria-hidden="true" />,
  },
  {
    title: 'Entity Framework Core',
    node: <SiDotnet size="1em" color="#512bd4" aria-hidden="true" />,
  },
  {
    title: 'Sequelize',
    node: <SiSequelize size="1em" color="#52b0e8" aria-hidden="true" />,
  },
  {
    title: 'HTML5',
    node: <FaHtml5 size="1em" color="#e34f26" aria-hidden="true" />,
  },
  {
    title: 'CSS3',
    node: <FaCss3Alt size="1em" color="#1572b6" aria-hidden="true" />,
  },
  {
    title: 'JavaScript',
    node: <SiJavascript size="1em" color="#f7df1e" aria-hidden="true" />,
  },
  {
    title: 'TypeScript',
    node: <SiTypescript size="1em" color="#3178c6" aria-hidden="true" />,
  },
  {
    title: 'React',
    node: <FaReact size="1em" color="#61dafb" aria-hidden="true" />,
  },
  {
    title: 'Git',
    node: <FaGitAlt size="1em" color="#f05032" aria-hidden="true" />,
  },
  {
    title: 'GitHub',
    node: <FaGithub size="1em" color="#f0f6fc" aria-hidden="true" />,
  },
  {
    title: 'Docker',
    node: <FaDocker size="1em" color="#2496ed" aria-hidden="true" />,
  },
  {
    title: 'Linux',
    node: <FaLinux size="1em" color="#fcc624" aria-hidden="true" />,
  },
]

function TechnologyLogoLoop() {
  return (
    <LogoLoop
      logos={logos}
      ariaLabel="Ícones das tecnologias que utilizo"
      logoHeight={32}
      gap={36}
      speed={64}
      labels="below"
      scaleOnHover
      className="technology-logo-loop"
    />
  )
}

export default TechnologyLogoLoop
