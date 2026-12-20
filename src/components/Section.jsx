const Section = ({ id, title, className = "", children }) => (
  <section id={id} className={`py-14 md:py-20 ${className}`}>
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <h2 className="mb-8 text-3xl leading-tight font-extrabold tracking-tight text-balance md:mb-10 md:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
);

export default Section;
