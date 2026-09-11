import { Lock } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const handleStaffLogin = () => {
    navigate("/staff-login");
  }

  return (
    <div className="p-4 flex justify-between border items-center">
      <div className="flex gap-2">
        <h3 className="text-blue-600 font-semibold">MedCentral</h3>
        <p className="text-sm">Hospital & Medical Centre</p>
      </div>
      <Button onClick={handleStaffLogin} className="flex items-center gap-2 rounded-full bg-blue-100/80 px-5 py-2.5 text-sm font-semibold text-blue-950 hover:bg-blue-200 transition-colors">
        <Lock className="h-4 w-4 text-blue-950" />
        <span>Staff Login</span>
      </Button>
    </div>
  );
}; 

export default Header