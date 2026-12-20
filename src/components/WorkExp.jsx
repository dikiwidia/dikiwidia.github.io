// Setiap pekerjaan adalah satu ruas batang bambu pada garis waktu.
const WorkExpComponent = ({ title, place, period, location, desc }) => {
  const current = period.endsWith("Saat ini");
  return (
    <li className="grid grid-cols-[0.75rem_1fr] gap-x-5 md:grid-cols-[11rem_0.75rem_1fr] md:gap-x-8">
      <p className="col-start-2 row-start-1 text-sm font-semibold text-brand md:col-start-1 md:pt-1 md:text-right">
        {period}
      </p>
      <span
        aria-hidden="true"
        className={`col-start-1 row-span-2 row-start-1 mb-1 rounded-sm border-y-2 md:col-start-2 md:row-span-1 ${
          current
            ? "border-green-900 bg-green-600 dark:border-green-200 dark:bg-green-500"
            : "border-green-500 bg-green-200 dark:border-green-700 dark:bg-green-900"
        }`}
      />
      <div className="col-start-2 pb-10 md:col-start-3 md:row-start-1">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="font-medium">{place}</p>
        <p className="mb-3 text-sm text-muted">{location}</p>
        <p className="max-w-[65ch] leading-relaxed text-muted">{desc}</p>
      </div>
    </li>
  );
};

export default WorkExpComponent;
