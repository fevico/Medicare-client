import { Button } from "@/components/ui/button";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
    const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle sign-in logic here
    navigate('/dashboard');
  }

  return (
    <div className="flex min-h-screen">
      <div className="w-[35%] bg-blue-800">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <h2 className="text-2xl font-bold text-white">MedCentral MS</h2>
          <p className="text-white text-sm">Hospital Management System</p>
        </div>
        <div className="absolute bottom-0 w-full p-4 ">
          <p className="text-gray-300 text-sm">
            © 2026 MedCentral. All rights reserved.
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="text-start mb-4">
          <h4 className="text-2xl font-bold text-gray-900">Welcome back!</h4>
          <p className="text-gray-600 text-sm">
            Sign in to your MedCentral account
          </p>
        </div>

        {/* form */}
        <div className="">
          <form action="">
            {/* email address */}
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-gray-700 font-semibold mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* password */}
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-gray-700 font-semibold mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={20} className="text-gray-500" />
                  ) : (
                    <Eye size={20} className="text-gray-500" />
                  )}
                </button>
              </div>
            </div>
            <div className="flex w-full">
              <Button
                className="w-full bg-blue-700 hover:bg-blue-800"
                onClick={handleSignIn}
              >
                {" "}
                <LogIn /> Sign In
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
