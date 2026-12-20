import { FaEnvelope, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { MdVerifiedUser } from "react-icons/md";
import portrait from "../assets/mochdikiwidianto_updated.webp";
import bamboo from "../assets/background_header.webp";
import CertificateComponent from "../components/Certificate";
import Navbar from "../components/Navbar";
import ProgramLangComponent from "../components/ProgramLang";
import ProjectExpComponent from "../components/ProjectExp";
import Section from "../components/Section";
import WorkExpComponent from "../components/WorkExp";
import { certificates, projects, skillGroups, works } from "../data/portfolio";

const email = "diki.widianto@unilam.ac.id";
const mailto = `mailto:${email}?subject=${encodeURIComponent("Diskusi proyek")}`;

const socials = [
  { label: "GitHub", href: "https://github.com/dikiwidia", Icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mochdikiwidianto/",
    Icon: FaLinkedin,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@TemanNgodingUnilam",
    Icon: FaYoutube,
  },
];

const contacts = [
  { label: "Wilayah Negara", value: "Rangkasbitung, Banten, Indonesia 🇮🇩" },
  {
    label: "Surat Elektronik",
    value: email,
    href: mailto,
  },
  {
    label: "Situs Web",
    value: "dikiwidia.github.io",
    href: "https://dikiwidia.github.io",
  },
];

const MainPage = () => (
  <>
    <Navbar />
    <main>
      <section
        id="beranda"
        className="on-green relative isolate overflow-hidden bg-green-600 text-white"
      >
        <img
          src={bamboo}
          alt=""
          className="absolute inset-0 -z-10 size-full object-cover mix-blend-luminosity"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-green-500/40 via-green-700/90 via-50% to-green-800 md:bg-linear-to-r md:from-green-800 md:via-green-700/90 md:via-50% md:to-green-500/40" />
        <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 pt-12 pb-10 md:grid-cols-[1fr_auto] md:gap-12 md:px-8 md:py-20 lg:py-28">
          <img
            src={portrait}
            width="747"
            height="747"
            alt="Foto Moch Diki Widianto"
            className="size-52 justify-self-center rounded-full object-cover ring-4 ring-white md:order-last md:size-64 lg:size-88"
          />
          <div className="text-center md:text-left">
            <h1 className="text-[min(8.4vw,3rem)] leading-[1.15] font-extrabold tracking-tight text-balance md:text-4xl lg:text-[3.5rem]">
              Moch Diki Widianto{" "}
              <MdVerifiedUser
                aria-hidden="true"
                className="inline size-[0.6em] text-green-200"
              />
            </h1>
            <p className="mx-auto mt-4 max-w-[46ch] leading-relaxed text-pretty text-white/90 md:mx-0 md:mt-5 md:text-lg">
              Saya membangun sistem informasi, ERP, dan aplikasi mobile untuk
              kampus, perusahaan, dan pemerintah daerah.
            </p>
            <p className="mt-2 text-sm text-white/90 md:text-base">
              <i>Fullstack developer</i> di Rangkasbitung, Banten
            </p>
            <div className="mx-auto mt-7 grid max-w-md grid-cols-2 gap-3 md:mx-0 md:mt-8 md:flex md:max-w-none">
              <a
                href={mailto}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-2 font-bold whitespace-nowrap max-[360px]:text-sm text-green-800 transition-colors hover:bg-green-100 md:px-5"
              >
                <FaEnvelope aria-hidden="true" className="size-4.5" />
                Hubungi saya
              </a>
              <a
                href="#proyek"
                className="flex min-h-12 items-center justify-center rounded-lg border border-white/60 px-2 font-bold whitespace-nowrap max-[360px]:text-sm transition-colors hover:bg-white hover:text-green-800 md:px-5"
              >
                Lihat proyek
              </a>
            </div>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-5 max-[360px]:gap-x-3 md:justify-start">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-11 items-center gap-2 text-sm font-semibold max-[360px]:gap-1.5 text-white/90 transition-colors hover:text-green-200"
                  >
                    <Icon aria-hidden="true" className="size-4.5" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section id="proyek" title="Portofolio / Proyek Pekerjaan">
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectExpComponent key={project.title} {...project} />
          ))}
        </ul>
      </Section>

      <Section id="tentang" title="Tentang Saya" className="bg-surface">
        <div className="grid gap-10 md:grid-cols-[1.8fr_1fr] lg:gap-20">
          <div className="max-w-[65ch] space-y-4 text-lg leading-relaxed">
            <p>
              Perkenalkan Saya Moch Diki Widianto dari Rangkasbitung, Banten,
              Indonesia. Saya merupakan seorang <i>fullstack developer</i> yang
              mempelajari bahasa pemrograman secara mandiri mencari informasi
              dari berbagai sumber di internet. Saya menyukai dunia pemrograman
              dan familiar dengan beberapa bahasa pemrograman juga berbagai
              macam <i>framework</i>.
            </p>
            <p>
              Beberapa diantaranya PHP, Laravel, React, VueJs, Flutter dan masih
              banyak lagi. Untuk dapat terhubung, Anda dapat menghubungi Saya
              melalui Email, LinkedIn atau sosial media lainnya yang
              terdapat pada halaman ini.
            </p>
          </div>
          <dl className="space-y-5">
            {contacts.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-semibold wrap-anywhere">
                  {href ? (
                    <a
                      href={href}
                      className="text-brand underline-offset-4 hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="pengalaman" title="Pengalaman Bekerja">
        <ol>
          {works.map((work) => (
            <WorkExpComponent key={work.period} {...work} />
          ))}
        </ol>
      </Section>

      <Section
        id="sertifikat"
        title="Sertifikat Kemampuan / Pelatihan"
        className="bg-surface"
      >
        <ul className="grid lg:grid-cols-2 lg:gap-x-12">
          {certificates.map((certificate) => (
            <CertificateComponent key={certificate.title} {...certificate} />
          ))}
        </ul>
      </Section>

      <Section id="keahlian" title="Bahasa Pemrograman / Framework / Keahlian">
        <div className="space-y-10">
          {skillGroups.map(({ title, skills }) => (
            <div
              key={title}
              className="grid gap-5 border-t border-line pt-6 lg:grid-cols-[12rem_1fr]"
            >
              <h3 className="text-lg font-bold">{title}</h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
                {skills.map((skill) => (
                  <ProgramLangComponent key={skill.lang} {...skill} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </main>

    <footer id="kontak" className="on-green bg-linear-to-br from-green-700 to-green-900 text-white">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 md:px-8 md:pt-20">
        <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-balance md:text-4xl">
          Punya sistem yang ingin dibangun?
        </h2>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/85">
          Ceritakan kebutuhan Anda lewat email.
        </p>
        <a
          href={mailto}
          className="mt-7 inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-white px-5 font-bold text-green-800 transition-colors hover:bg-green-100"
        >
          <FaEnvelope aria-hidden="true" className="size-4.5" />
          {email}
        </a>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="text-sm text-white/90">
          Hak Cipta &copy; {new Date().getFullYear()} Moch Diki Widianto
        </p>
        <ul className="-ml-3 flex">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-11 items-center justify-center transition-colors hover:text-green-200"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  </>
);

export default MainPage;
