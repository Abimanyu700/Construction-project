import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../../context/FormContext"; // ✅ Make sure this path is correct

const ClientPlanStep = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const navigate = useNavigate();

  

  const { formData, updateFormData } = useFormData();

    // console.log(formData);

  // Load the previous selection (if any)
  useEffect(() => {
    if (formData.planStatus) {
      setSelectedOption(formData.planStatus);
    }
  }, [formData.planStatus]);

  const handleNext = () => {
    if (selectedOption) {
      updateFormData("planStatus", selectedOption);
      navigate("/building-type");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative">
      {/* Close Button */}
      <button
        className="absolute top-5 right-5 text-2xl text-black font-bold"
        onClick={() => navigate("/")}
      >
        ×
      </button>

      <h1 className="text-2xl md:text-3xl font-semibold mb-10 text-center">Get Started!</h1>

      {/* Plan Selection Options */}
      <div className="flex flex-col gap-4 w-72">
        {["Need a Plan", "Have a Plan"].map((option) => {
          const isSelected = selectedOption === option;

          return (
            <div
              key={option}
              onClick={() => setSelectedOption(option)}
              className={`flex items-center rounded-xl px-4 py-3 cursor-pointer transition duration-300 border ${
                isSelected
                  ? "border-lime-400 bg-white"
                  : "border-gray-200 hover:border-lime-400 hover:bg-[#fefef8]"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${
                  isSelected ? "border-black" : "border-gray-400"
                }`}
              >
                {isSelected && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
              </div>
              <span className="text-gray-800 font-medium">{option}</span>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-10">
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 border border-black rounded-lg text-black hover:bg-gray-100"
        >
          Back
        </button>
        <button
          disabled={!selectedOption}
          onClick={handleNext}
          className={`px-6 py-2 rounded-lg font-medium flex items-center gap-1 ${
            selectedOption
              ? "bg-black text-white hover:bg-gray-900"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Next <span className="text-lg leading-none">›</span>
        </button>
      </div>
    </div>
  );
};

export default ClientPlanStep;
