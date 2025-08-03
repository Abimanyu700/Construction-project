import React, { useState } from "react";
import { FaUser, FaUserTie } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const JoinPage = () => {
  const [selectedRole, setSelectedRole] = useState("");
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === "client") {
      navigate("/client-plan");
    }
    // You can add logic for contractor navigation here in future.
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative">
      <button className="absolute top-5 right-5 text-2xl text-black font-bold">×</button>

      <h1 className="text-2xl md:text-3xl font-semibold mb-10 text-center">
        Join as a Client or Contractor/Vendor
      </h1>

      <div className="flex flex-col md:flex-row gap-6">
        <div
          onClick={() => handleRoleSelect("client")}
          className={`w-72 p-6 rounded-xl border cursor-pointer transition duration-300 relative ${
            selectedRole === "client"
              ? "border-lime-500 bg-[#fefef8]"
              : "border-gray-300 hover:border-lime-400 hover:bg-[#fefef8]"
          }`}
        >
          <div className="flex items-center space-x-4">
            <FaUser className="text-3xl text-black" />
            <p className="text-gray-800 font-medium">
              I’m a Client, building <br /> my dream
            </p>
          </div>
          <div className="absolute top-4 right-4 w-5 h-5 border-2 border-gray-400 rounded-full flex items-center justify-center">
            {selectedRole === "client" && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
          </div>
        </div>

        <div
          onClick={() => handleRoleSelect("contractor")}
          className={`w-72 p-6 rounded-xl border cursor-pointer transition duration-300 relative ${
            selectedRole === "contractor"
              ? "border-lime-500 bg-[#fefef8]"
              : "border-gray-300 hover:border-lime-400 hover:bg-[#fefef8]"
          }`}
        >
          <div className="flex items-center space-x-4">
            <FaUserTie className="text-3xl text-black" />
            <p className="text-gray-800 font-medium">
              I’m a Contractor/Vendor, <br /> looking for work
            </p>
          </div>
          <div className="absolute top-4 right-4 w-5 h-5 border-2 border-gray-400 rounded-full flex items-center justify-center">
            {selectedRole === "contractor" && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
          </div>
        </div>
      </div>

      <p className="mt-8 text-gray-500 text-sm">
        Already have an account?{" "}
        <a href="/login" className="text-lime-600 font-medium hover:underline">
          Log In
        </a>
      </p>
    </div>
  );
};

export default JoinPage;
