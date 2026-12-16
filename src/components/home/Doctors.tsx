export interface DoctorItem {
  id: number;
  initials: string;
  name: string;
  department: string;
}

export const DOCTORS: DoctorItem[] = [
  { id: 1, initials: "LK", name: "Dr. Lily Kim", department: "Cardiology" },
  {
    id: 2,
    initials: "RP",
    name: "Dr. Rohan Patel",
    department: "Emergency Medicine",
  },
  { id: 3, initials: "AC", name: "Dr. Anna Chen", department: "Maternity" },
  { id: 4, initials: "ME", name: "Dr. Mark Ellis", department: "Pediatrics" },
];

interface DoctorsProps {
  selectedDoctorId?: number | null;
  onSelect?: (doctorId: number | null) => void;
}

const Doctors = ({ selectedDoctorId, onSelect }: DoctorsProps) => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {DOCTORS.map((doctor) => {
        const isSelected = selectedDoctorId === doctor.id;

        return (
          <button
            key={doctor.id}
            type="button"
            onClick={() => onSelect?.(isSelected ? null : doctor.id)}
            className={`flex cursor-pointer items-center gap-3.5 rounded-2xl border bg-white px-4 py-3.5 text-left transition-all duration-200 ${
              isSelected
                ? "border-[#2B4394] bg-[#F4F7FF] ring-2 ring-[#2B4394]/15"
                : "border-[#E2E8F0] hover:border-[#C5D2F0] hover:shadow-[0_4px_14px_rgba(43,67,148,0.06)]"
            }`}
          >
            {/* Initials Badge */}
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                isSelected
                  ? "bg-[#2B4394] text-white"
                  : "bg-[#E8EEF8] text-[#2B4394]"
              }`}
            >
              {doctor.initials}
            </div>

            {/* Name & Specialty */}
            <div className="min-w-0">
              <h4 className="truncate text-[13.5px] font-bold leading-snug text-[#0F172A]">
                {doctor.name}
              </h4>
              <p className="truncate text-xs text-[#64748B]">
                {doctor.department}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default Doctors;
