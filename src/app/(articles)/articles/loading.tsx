export default function Loading() {
  return (
    <section className="px-[max(12px,calc((100%-1208px)/2))] mt-20">
      <div className="h-10 w-40 rounded bg-[#f3f2f1] animate-pulse mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-96 rounded bg-[#f3f2f1] animate-pulse" />
        ))}
      </div>
    </section>
  );
}