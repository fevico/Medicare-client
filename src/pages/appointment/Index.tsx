import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppointmentForm from "@/components/appointment/AppointmentForm";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#F7F9FC]">
      {/* Dedicated Book Appointment Top Header */}
      <header className="sticky top-0 z-10 w-full border-b border-[#E6EAF2] bg-white">
        <div className="flex h-14 w-full items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2B4394] transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>MedCentral</span>
          </button>

          <h1 className="text-xs sm:text-sm font-bold text-[#0F172A]">
            Book Appointment
          </h1>

          <button
            type="button"
            onClick={() => navigate("/staff-login")}
            className="cursor-pointer text-xs font-semibold text-[#2B4394] hover:underline"
          >
            Staff Login
          </button>
        </div>
      </header>

      {/* Main Form Container */}
      <main className="pb-12">
        <AppointmentForm />
      </main>
    </div>
  );
};

export default Index;
