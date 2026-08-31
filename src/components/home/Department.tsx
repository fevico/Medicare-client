import CardItems from "./CardItems";

const Department = () => {
  return (
    <div className="flex flex-col items-center py-12">
      <h2 className="font-semibold">Our Departments</h2>
      <span className="text-slate-500 text-sm">
        World-class specialists across every field
      </span>
      <CardItems />    
    </div>
  );
};

export default Department;
