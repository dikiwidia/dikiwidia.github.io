import {
  DiCss3Full,
  DiDart,
  DiHtml5,
  DiJavascript1,
  DiJqueryLogo,
  DiLaravel,
  DiPhp,
  DiReact,
  DiUbuntu,
} from "react-icons/di";
import {
  FaBootstrap,
  FaProjectDiagram,
  FaVuejs,
} from "react-icons/fa";
import { FiFigma } from "react-icons/fi";
import { RiTailwindCssFill } from "react-icons/ri";

const programs = {
  html5: { title: "HTML5", Icon: DiHtml5, color: "text-orange-500" },
  css3: { title: "CSS3", Icon: DiCss3Full, color: "text-blue-700 dark:text-blue-500" },
  js: { title: "JavaScript", Icon: DiJavascript1, color: "text-yellow-500" },
  php: { title: "PHP", Icon: DiPhp, color: "text-blue-500" },
  laravel: { title: "Laravel", Icon: DiLaravel, color: "text-orange-500" },
  react: { title: "React", Icon: DiReact, color: "text-blue-500" },
  dart: { title: "Dart", Icon: DiDart, color: "text-blue-400" },
  tailwindcss: {
    title: "TailwindCSS",
    Icon: RiTailwindCssFill,
    color: "text-sky-500",
  },
  vuejs: { title: "VueJS", Icon: FaVuejs, color: "text-green-500" },
  jquery: { title: "jQuery", Icon: DiJqueryLogo, color: "text-blue-500" },
  bootstrap: { title: "Bootstrap", Icon: FaBootstrap, color: "text-blue-400" },
  "ubuntu-server": {
    title: "Ubuntu Server",
    Icon: DiUbuntu,
    color: "text-red-400",
  },
  figma: { title: "Figma", Icon: FiFigma, color: "text-blue-400" },
};

const ProgramLangComponent = ({ lang }) => {
  const { title, Icon, color } = programs[lang] ?? {
    title: lang,
    Icon: FaProjectDiagram,
    color: "text-rose-400",
  };

  return (
    <li className="flex items-center gap-3 max-[360px]:gap-2 max-[360px]:text-sm">
      <Icon aria-hidden="true" className={`size-10 shrink-0 ${color}`} />
      <span className="min-w-0 leading-tight font-semibold">{title}</span>
    </li>
  );
};

export default ProgramLangComponent;
