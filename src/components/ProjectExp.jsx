import { FaExternalLinkAlt } from "react-icons/fa";

const ProjectExpComponent = ({ title, tech, image, link, desc }) => (
  <li className="group relative flex flex-col">
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      <img
        src={image}
        width="960"
        height="477"
        loading="lazy"
        alt={`Tampilan ${title}`}
        className="aspect-2/1 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
    <h3 className="mt-4 text-xl font-bold">
      {/* after:inset-0 membuat seluruh kartu dapat diklik */}
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 transition-colors after:absolute after:inset-0 group-hover:text-brand"
      >
        {title}
        <FaExternalLinkAlt aria-hidden="true" className="size-3.5 text-brand" />
      </a>
    </h3>
    <p className="mb-2 text-sm font-semibold text-brand">{tech}</p>
    <p className="leading-relaxed text-muted">{desc}</p>
  </li>
);

export default ProjectExpComponent;
