import { MapPin, Home, Star, Clock, Building, Infinity as InfinityIcon } from "lucide-react";

const stats = [
  {
    icon: MapPin,
    value: "12",
    label: "Number of Territories",
  },
  {
    icon: Home,
    value: "1,000+",
    label: "Customers Served",
  },
  {
    icon: Building,
    value: "Texas",
    label: "Proudly Serving",
  },
  {
    icon: Star,
    value: "700+",
    label: "5 Star Reviews",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Inspections Availability",
  },
  {
    icon: InfinityIcon,
    value: "Endless",
    label: "The Possibilities",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-[#0a2240] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3C/g%3E%3C/svg%3E")` }} />
      <div className="container relative z-10">
        <div className="text-center mb-16 space-y-2">
          <span className="text-accent font-black uppercase tracking-[0.3em] text-[10px]">Verified Track Record</span>
          <h2 className="text-3xl md:text-5xl font-black text-white font-display uppercase tracking-tight italic">Precision By The <span className="text-accent">Numbers</span></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-white">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-count-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mb-4">
                <stat.icon className="h-6 w-6 text-accent" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground">
                {stat.value}
              </p>
              <p className="text-sm text-primary-foreground/70 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
