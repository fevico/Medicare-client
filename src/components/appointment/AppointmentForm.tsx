import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import CardItems from "../home/CardItems";
import { Card } from "../ui/card";
import Doctors from "../home/Doctors";

const AppointmentForm = () => {
  const [searchParams] = useSearchParams();
  const [selectedDepartment, setSelectedDepartment] = useState(
    searchParams.get("department") || ""
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="">
        <div className="mb-8">
          <p className="text-sm text-gray-500 font-semibold mb-3">
            1. Choose Department
          </p>
          <CardItems
            selectedDepartment={selectedDepartment}
            onSelect={setSelectedDepartment}
          />
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 font-semibold">
            2. Choose Doctor
          </p>
          {/* <CardItems /> */}
          <Doctors/>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 font-semibold">
            3. Your Details
          </p>
          <div className="">
        <Card className="w-full bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        
        {/* Row 1: Full Name & Phone Number */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col space-y-2">
            <label className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Jane Smith"
              className="w-full px-4 py-3 bg-slate-50/80 border border-slate-200/60 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+1 555 000 0000"
              className="w-full px-4 py-3 bg-slate-50/80 border border-slate-200/60 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Row 2: Email Address (Half Width) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col space-y-2">
            <label className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Email Address
            </label>
            <input
              type="email"
              placeholder="jane@example.com"
              className="w-full px-4 py-3 bg-slate-50/80 border border-slate-200/60 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Row 3: Reason for Visit (Textarea) */}
        <div className="flex flex-col space-y-2">
          <label className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
            Reason for Visit
          </label>
          <textarea
            rows={3}
            placeholder="Briefly describe your symptoms or reason..."
            className="w-full px-4 py-3 bg-slate-50/80 border border-slate-200/60 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
          />
        </div>

        {/* Action Button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#8b9bb4] hover:bg-[#7a8ba4] text-white font-medium text-sm rounded-xl transition-colors shadow-sm"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Confirm Appointment</span>
        </button>
      </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentForm;
