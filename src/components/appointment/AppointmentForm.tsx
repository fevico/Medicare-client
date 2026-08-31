import CardItems from "../home/CardItems";

const AppointmentForm = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="">
        <div className="mb-4">
          <p className="text-sm text-gray-400 font-semibold">
            1. Choose Department
          </p>
          <CardItems />
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 font-semibold">
            2. Choose Doctor
          </p>
          <CardItems />
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 font-semibold">
            3. Choose Doctor
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppointmentForm;
