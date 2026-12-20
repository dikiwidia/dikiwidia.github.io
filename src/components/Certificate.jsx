import { FaDownload } from "react-icons/fa";

const CertificateComponent = ({ title, issuer, image, link, desc }) => (
  <li className="flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:gap-6">
    <img
      src={image}
      width="720"
      height="495"
      loading="lazy"
      alt={title}
      className="aspect-3/2 w-full shrink-0 self-start rounded-md border border-line bg-white object-contain sm:w-44"
    />
    <div>
      <h3 className="text-lg leading-snug font-bold">{title}</h3>
      <p className="mb-2 text-sm font-semibold text-brand">{issuer}</p>
      <p className="leading-relaxed text-muted">{desc}</p>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Unduh ${title}`}
          className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline"
        >
          <FaDownload aria-hidden="true" className="size-4" />
          Unduh sertifikat
        </a>
      )}
    </div>
  </li>
);

export default CertificateComponent;
