import { VALUE_PROPOSITIONS } from '../data/mock-data';

export function ValuePropositions() {
  return (
    <section className="py-8 sm:py-10 border-t border-b border-[#ece6dc] bg-[#faf8f5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {VALUE_PROPOSITIONS.map((prop) => {
            const Icon = prop.icon;
            return (
              <div
                key={prop.id}
                className="flex items-center space-x-3.5 group text-left"
              >
                <div className="flex-shrink-0 text-stone-700 group-hover:text-[#b2834b] transition-colors">
                  <Icon className="h-6 w-6 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-stone-900 uppercase">
                    {prop.title}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-stone-500 font-light mt-0.5">
                    {prop.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
