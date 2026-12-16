import type { ComponentType } from "react";
import { Baby, Heart, Microscope } from "lucide-react";

type IconProps = { className?: string };

const NeurologyIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 4a6.5 6.5 0 0 0-6.5 6.5c0 2.3 1.1 4.2 2.5 5.4V19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1.2h1.5a1.5 1.5 0 0 0 1.5-1.5V14l1.3-.8a.8.8 0 0 0 .2-1.1L17.5 10A6 6 0 0 0 12 4Z" />
    <path d="M9.5 9.5a2 2 0 0 1 3.5-1.3" />
    <path d="M10 12.5a2 2 0 0 0 3.2.8" />
    <path d="M12 8v5" />
  </svg>
);

const MaternityIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <circle cx="11.5" cy="4.5" r="2" />
    <path d="M13 8.5c0-1.1-.9-2-2-2s-2 .9-2 2v4.3l-.9 3.7c-.2.7.3 1.5 1.1 1.5H10v3a1 1 0 1 0 2 0v-3h1a1 1 0 0 0 1-1v-1.1c1.3-.5 2.2-1.8 2.2-3.2 0-1.9-1.4-3.4-3.2-3.7v-.5Z" />
  </svg>
);

const GeneralSurgeryIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect
      x="2.5"
      y="9.2"
      width="19"
      height="5.6"
      rx="2.8"
      transform="rotate(-45 12 12)"
      fill="currentColor"
      fillOpacity="0.16"
    />
    <rect
      x="2.5"
      y="9.2"
      width="19"
      height="5.6"
      rx="2.8"
      transform="rotate(45 12 12)"
      fill="currentColor"
      fillOpacity="0.16"
    />
    <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    <circle cx="10.2" cy="10.2" r="0.6" fill="currentColor" />
    <circle cx="13.8" cy="13.8" r="0.6" fill="currentColor" />
    <circle cx="13.8" cy="10.2" r="0.6" fill="currentColor" />
    <circle cx="10.2" cy="13.8" r="0.6" fill="currentColor" />
  </svg>
);

const EmergencyMedicineIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" y1="4" x2="12" y2="20" />
    <line x1="5.1" y1="8" x2="18.9" y2="16" />
    <line x1="18.9" y1="8" x2="5.1" y2="16" />
  </svg>
);

const OrthopedicsIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="8.5" y="4" width="7" height="3.2" rx="1.5" />
    <rect x="8" y="8.6" width="8" height="3.2" rx="1.5" />
    <rect x="8" y="13.2" width="8" height="3.2" rx="1.5" />
    <rect x="9" y="17.8" width="6" height="2.6" rx="1.3" />
    <line x1="12" y1="7.2" x2="12" y2="8.6" />
    <line x1="12" y1="11.8" x2="12" y2="13.2" />
    <line x1="12" y1="16.4" x2="12" y2="17.8" />
  </svg>
);

export interface DepartmentItem {
  icon: ComponentType<IconProps>;
  title: string;
  description: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    icon: Heart,
    title: "Cardiology",
    description: "Heart & cardiovascular care",
  },
  {
    icon: NeurologyIcon,
    title: "Neurology",
    description: "Brain, spine & nervous system",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Children & adolescent health",
  },
  {
    icon: MaternityIcon,
    title: "Maternity",
    description: "Prenatal, postnatal & OB-GYN",
  },
  {
    icon: GeneralSurgeryIcon,
    title: "General Surgery",
    description: "Surgical procedures & post-op care",
  },
  {
    icon: EmergencyMedicineIcon,
    title: "Emergency Medicine",
    description: "24/7 urgent & critical care",
  },
  {
    icon: OrthopedicsIcon,
    title: "Orthopedics",
    description: "Bone, joint & muscle conditions",
  },
  {
    icon: Microscope,
    title: "Radiology",
    description: "Imaging, scans & diagnostics",
  },
];

interface CardItemsProps {
  selectedDepartment?: string;
  onSelect?: (department: string) => void;
  variant?: "home" | "compact";
}

const CardItems = ({
  selectedDepartment,
  onSelect,
  variant = "home",
}: CardItemsProps) => {
  const isCompact = variant === "compact";

  return (
    <div
      className={`grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${
        isCompact ? "gap-3" : "gap-5"
      }`}
    >
      {DEPARTMENTS.map((item) => {
        const Icon = item.icon;
        const isSelected = selectedDepartment === item.title;

        return (
          <button
            key={item.title}
            type="button"
            onClick={() => onSelect?.(item.title)}
            className={`group flex flex-col items-start rounded-2xl border bg-white text-left transition-all duration-200 ${
              isCompact ? "p-4" : "p-5"
            } ${
              isSelected
                ? "border-[#2B4394] bg-[#F4F7FF] ring-2 ring-[#2B4394]/15"
                : "border-[#E2E8F0] hover:border-[#C5D2F0] hover:shadow-[0_4px_16px_rgba(43,67,148,0.08)]"
            } ${onSelect ? "cursor-pointer" : "cursor-default"}`}
          >
            {isCompact ? (
              <div
                className={`mb-3 transition-colors ${
                  isSelected
                    ? "text-[#2B4394]"
                    : "text-[#334155] group-hover:text-[#2B4394]"
                }`}
              >
                <Icon className="h-[19px] w-[19px]" />
              </div>
            ) : (
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF0FA] text-[#2B4394] transition-colors group-hover:bg-[#E1E9FA]">
                <Icon className="h-5 w-5" />
              </div>
            )}

            {/* Department Title */}
            <h3
              className={`font-bold leading-snug text-[#0F172A] ${
                isCompact ? "mb-1 text-[13px]" : "mb-1 text-[15px]"
              }`}
            >
              {item.title}
            </h3>

            {/* Department Subtitle */}
            <p
              className={`text-[#64748B] ${
                isCompact
                  ? "text-[11.5px] leading-snug"
                  : "text-[13px] leading-relaxed"
              }`}
            >
              {item.description}
            </p>
          </button>
        );
      })}
    </div>
  );
};

export default CardItems;
