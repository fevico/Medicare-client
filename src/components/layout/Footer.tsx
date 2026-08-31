import { BriefcaseMedical, Star, Users } from "lucide-react";

interface StatItem {
  icon: React.ElementType;
  value: string;
  label: string;
}

const stats: StatItem[] = [
  {
    icon: Users,
    value: "50,000+",
    label: "Patients served",
  },
  {
    icon: BriefcaseMedical,
    value: "120+",
    label: "Specialist doctors",
  },
  {
    icon: Star,
    value: "4.9 / 5",
    label: "Patient satisfaction",
  },
];

const Footer = () => {
  return (
<footer className="w-full bg-[#f8fafc] border-t border-slate-100 py-12 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-2"
            >
              <Icon className="w-6 h-6 text-blue-600 mb-1" />
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                {stat.value}
              </h3>
              <p className="text-sm font-medium text-slate-500">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </footer>
  )
}

export default Footer