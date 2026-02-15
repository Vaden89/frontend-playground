import { ShowcaseCard } from "@/components/ShowcaseCard";
import { showcase } from "@/data/showcase";

export const ShowcaseSection = () => {
  return (
    <section className="pb-20 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto gap-8">
        {showcase.map((item, index) => {
          return <ShowcaseCard key={index} {...item} />;
        })}
      </div>
    </section>
  );
};
