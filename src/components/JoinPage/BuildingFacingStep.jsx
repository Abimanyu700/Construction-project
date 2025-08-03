import React from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../../context/FormContext";

const BuildingFacingStep = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormData();

    // console.log(formData);

  const options = ["North", "South", "East", "West"];
  const selectedFacing = formData.buildingFacing || "";

  const handleSelect = (facing) => {
    updateFormData("buildingFacing", facing); // Key and value separately
  };

  const handleNext = () => {
    if (selectedFacing) {
      navigate("/next-step-after-floor"); // Replace this with your actual next route
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 relative text-sm">
      {/* Close Button (optional functionality can be added) */}
      <button
        className="absolute top-5 right-5 text-xl text-black font-bold"
        onClick={() => navigate("/")}
        aria-label="Close"
      >
        ×
      </button>

      {/* Step Indicator */}
      <div className="mb-3">
        <span className="bg-zinc-900 text-lime-400 text-xs font-bold px-3 py-1 rounded-md">
          Step 3/7
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-xl md:text-2xl font-semibold mb-10 text-center">
        Select Building Facing
      </h1>

      {/* Facing Options */}
      <div className="grid grid-cols-2 gap-4 mb-8 w-full max-w-md">
        {options.map((option) => {
          const isSelected = selectedFacing === option;

          return (
            <div
              key={option}
              onClick={() => handleSelect(option)}
              className={`flex items-center px-4 py-3 rounded-xl cursor-pointer border transition duration-300 ${
                isSelected
                  ? "border-lime-500 bg-white"
                  : "border-gray-200 hover:border-lime-400 hover:bg-[#fefef8]"
              }`}
            >
              {/* Custom Radio Button */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${
                  isSelected ? "border-black" : "border-gray-400"
                }`}
              >
                {isSelected && (
                  <div className="w-2.5 h-2.5 bg-black rounded-full" />
                )}
              </div>
              <span className="text-gray-800 font-medium">{option}</span>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 border border-black rounded-lg text-black hover:bg-gray-100 text-sm"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedFacing}
          className={`px-6 py-2 rounded-lg font-medium flex items-center gap-1 text-sm ${
            selectedFacing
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

export default BuildingFacingStep;
