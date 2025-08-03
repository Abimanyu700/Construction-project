import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../../context/FormContext";

const BuildingTypeStep = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormData();

    // console.log(formData);

  const [selectedType, setSelectedType] = useState(formData.buildingType || "");

  const primaryOptions = ["Residential", "Commercial", "Apartment"];
  const secondaryOptions = ["Bungalow", "Beach Resort"];

  const handleSelect = (type) => {
    setSelectedType(type);
  };

  const handleNext = () => {
    if (selectedType) {
      updateFormData("buildingType", selectedType);
      navigate("/plan-measurement"); // Replace with actual route if different
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative px-4 text-sm">
      {/* Close Button */}
      <button
        onClick={handleBack}
        className="absolute top-5 right-5 text-2xl text-black font-bold"
        aria-label="Close"
      >
        ×
      </button>

      {/* Step Indicator */}
      <div className="mb-3">
        <span className="bg-zinc-900 text-lime-400 text-xs font-bold px-3 py-1 rounded-md">
          Step 1/7
        </span>
      </div>

      <h1 className="text-2xl md:text-3xl font-semibold mb-10 text-center">
        Select Building Type
      </h1>

      {/* Primary Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 w-full max-w-lg">
        {primaryOptions.map((option) => {
          const isSelected = selectedType === option;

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

      {/* Secondary Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg">
        {secondaryOptions.map((option) => {
          const isSelected = selectedType === option;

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
          onClick={handleBack}
          className="px-6 py-2 border border-black rounded-lg text-black hover:bg-gray-100"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedType}
          className={`px-6 py-2 rounded-lg font-medium flex items-center gap-1 ${
            selectedType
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

export default BuildingTypeStep;
