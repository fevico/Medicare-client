import { Plus, CalendarPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Department from "./Department";

const Index = () => {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    navigate("/book-appointment");
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center bg-[#F3F6FC] py-20 px-6 text-center">
        {/* Top Icon Box */}
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2B4394] text-white shadow-sm">
          <Plus className="h-7 w-7 stroke-[2.5]" />
        </div>

        {/* Main Heading */}
        <h1 className="mb-3.5 text-3xl sm:text-[42px] font-bold tracking-tight text-[#0F172A] leading-tight">
          Your health, our priority
        </h1>

        {/* Subtitle */}
        <p className="mb-8 max-w-[430px] text-[15px] leading-relaxed text-[#525D73]">
          Book an appointment with one of our specialists in under two minutes.
          No account needed.
        </p>

        {/* Primary CTA Button */}
        <button
          type="button"
          onClick={handleBookAppointment}
          className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#2B4394] px-7 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#22357A]"
        >
          <CalendarPlus className="h-[18px] w-[18px]" />
          <span>Book an Appointment</span>
        </button>
      </section>

      {/* Our Departments Section */}
      <Department />
    </div>
  );
};

export default Index;
