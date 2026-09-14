import { Sidebar } from "lucide-react";
import Header from "./Header";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen w-screen">
      <div className="w-[20%] bg-gray-100">
        <Sidebar />
      </div>

      <div className="flex-1">
        <Header />
      </div>
    </div>
  );
};

export default DashboardLayout;
