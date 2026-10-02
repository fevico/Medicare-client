import { Search } from "lucide-react";

const Header = () => {
         
  return (
    
    <div className="flex bg-gray-300 p-4 justify-between items-center">
      <div className="flex gap-4">
        <h4>Dashboard</h4>
        <div className="relative">
          <input type="text" placeholder="Search..." />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div> 
    </div>
  );
};

export default Header;
