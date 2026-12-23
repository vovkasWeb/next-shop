export default function Loading() {
  return (
    <section className="px-[max(12px,calc((100%-1208px)/2))] mt-20">
      <div className="h-10 w-48 rounded bg-[#f3f2f1] animate-pulse mb-8" />
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 xl:gap-10">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-64 rounded bg-[#f3f2f1] animate-pulse" />
        ))}
      </div>
    </section>
  );
}
