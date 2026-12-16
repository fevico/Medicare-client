import { useNavigate } from "react-router-dom";
import CardItems from "./CardItems";

const Department = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="mx-auto flex w-full max-w-[1060px] flex-col items-center">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-[#0F172A]">
          Our Departments
        </h2>
        <p className="mt-2 text-sm text-[#64748B]">
          World-class specialists across every field
        </p>

        <div className="mt-10 w-full">
          <CardItems
            onSelect={(department) =>
              navigate(
                `/book-appointment?department=${encodeURIComponent(department)}`
              )
            }
          />
        </div>
      </div>
    </section>
  );
};

export default Department;
