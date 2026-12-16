import { Lock } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const handleStaffLogin = () => {
    navigate("/staff-login");
  }

  return (
    <header className="w-full border-b border-[#E6EAF2] bg-white">
      <div className="mx-auto flex max-w-[1060px] items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex cursor-pointer flex-col items-start text-left"
        >
          <h3 className="text-base font-bold leading-tight text-[#2B4394]">
            MedCentral
          </h3>
          <p className="text-xs text-[#64748B]">Hospital &amp; Medical Centre</p>
        </button>
        <Button
          onClick={handleStaffLogin}
          className="flex cursor-pointer items-center gap-2 rounded-full bg-[#EBF0FA] px-5 py-2.5 text-sm font-semibold text-[#2B4394] transition-colors hover:bg-[#DCE5F7]"
        >
          <Lock className="h-4 w-4 text-[#2B4394]" />
          <span>Staff Login</span>
        </Button>
      </div>
    </header>
  );
}; 

export default Header