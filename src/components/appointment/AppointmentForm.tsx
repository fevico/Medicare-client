import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import CardItems from "../home/CardItems";
import Doctors, { DOCTORS } from "../home/Doctors";

const AppointmentForm = () => {
  const [searchParams] = useSearchParams();
  const [selectedDepartment, setSelectedDepartment] = useState(
    searchParams.get("department") || ""
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");

  const isFormReady =
    Boolean(selectedDepartment) &&
    fullName.trim().length > 0 &&
    phone.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDepartment) {
      toast.error("Please select a department first.");
      return;
    }
    if (!fullName.trim() || !phone.trim()) {
      toast.error("Please enter your full name and phone number.");
      return;
    }
    const doctor = DOCTORS.find((d) => d.id === selectedDoctorId);
    toast.success(
      `Appointment request submitted for ${selectedDepartment}${
        doctor ? ` with ${doctor.name}` : " (doctor to be assigned by admin)"
      }.`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-[740px] space-y-8 px-4 py-8"
    >
      {/* 1. Choose Department */}
      <section>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#475569]">
          1. CHOOSE DEPARTMENT
        </h2>
        <CardItems
          variant="compact"
          selectedDepartment={selectedDepartment}
          onSelect={setSelectedDepartment}
        />
      </section>

      {/* 2. Choose Doctor */}
      <section>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#475569]">
          2. CHOOSE DOCTOR{" "}
          <span className="font-normal normal-case tracking-normal text-[#64748B]">
            (optional — admin can assign)
          </span>
        </h2>
        <Doctors
          selectedDoctorId={selectedDoctorId}
          onSelect={setSelectedDoctorId}
        />
      </section>

      {/* 3. Your Details */}
      <section>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#475569]">
          3. YOUR DETAILS
        </h2>

        <div className="space-y-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          {/* Row 1: Full Name & Phone Number */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="full-name"
                className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]"
              >
                Full Name
              </label>
              <input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Smith"
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-all focus:border-[#2B4394] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B4394]/15"
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="phone-number"
                className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]"
              >
                Phone Number
              </label>
              <input
                id="phone-number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555 000 0000"
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-all focus:border-[#2B4394] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B4394]/15"
              />
            </div>
          </div>

          {/* Row 2: Email Address (Half Width) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="email-address"
                className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]"
              >
                Email Address
              </label>
              <input
                id="email-address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-all focus:border-[#2B4394] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B4394]/15"
              />
            </div>
          </div>

          {/* Row 3: Reason for Visit */}
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="reason-for-visit"
              className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]"
            >
              Reason for Visit
            </label>
            <textarea
              id="reason-for-visit"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Briefly describe your symptoms or reason..."
              className="w-full resize-none rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-all focus:border-[#2B4394] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B4394]/15"
            />
          </div>

          {/* Action Button */}
          <button
            type="submit"
            className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors ${
              isFormReady
                ? "bg-[#2B4394] hover:bg-[#22357A]"
                : "bg-[#8B9BB4] hover:bg-[#7A8BA4]"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Confirm Appointment</span>
          </button>
        </div>
      </section>
    </form>
  );
};

export default AppointmentForm;
