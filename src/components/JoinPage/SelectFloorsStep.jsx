import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../../context/FormContext";

const SelectFloorsStep = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormData();

    // console.log(formData);

  const [selectedFloors, setSelectedFloors] = useState(formData.noOfFloors || "");
  const [customFloors, setCustomFloors] = useState("");
  const [inputError, setInputError] = useState("");

  const options = [
    "Ground Floor only",
    "Ground Floor + 1",
    "Ground Floor + 2",
    "Others",
  ];

  useEffect(() => {
    if (
      formData.noOfFloors &&
      !options.includes(formData.noOfFloors) &&
      formData.noOfFloors.startsWith("G+")
    ) {
      setSelectedFloors("Others");
      setCustomFloors(formData.noOfFloors);
    }
  }, [formData.noOfFloors]);

  const validateInput = (value) => {
    const regex = /^G\+([1-9][0-9]{0,2})$/;
    const match = value.match(regex);
    if (!match) return false;
    const number = parseInt(match[1], 10);
    return number >= 3 && number <= 164;
  };

  const handleNext = () => {
    const selectedValue =
      selectedFloors === "Others" ? customFloors.trim() : selectedFloors;

    if (selectedFloors === "Others" && !validateInput(customFloors.trim())) {
      setInputError("Please enter in 'G+<number>' format (e.g. G+4, G+10)");
      return;
    }

    updateFormData("noOfFloors", selectedValue);
    navigate("/interior-type");
  };

  const handleCustomChange = (e) => {
    setCustomFloors(e.target.value);
    setInputError("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 relative text-sm">
      <button
        className="absolute top-5 right-5 text-xl text-black font-bold"
        onClick={() => navigate("/")}
      >
        ×
      </button>

      <div className="mb-3">
        <span className="bg-zinc-900 text-lime-400 text-xs font-bold px-3 py-1 rounded-md">
          Step 4/7
        </span>
      </div>

      <h1 className="text-xl md:text-2xl font-semibold mb-10 text-center">
        Select No. of Floors
      </h1>

      <div className="grid grid-cols-2 gap-4 mb-8 w-full max-w-md">
        {options.map((option) => {
          const isSelected = selectedFloors === option;
          const isOthers = option === "Others";

          return (
            <div
              key={option}
              onClick={() => {
                setSelectedFloors(option);
                setInputError("");
              }}
              className={`flex flex-col px-4 py-3 rounded-xl cursor-pointer border transition duration-300 ${
                isSelected
                  ? "border-lime-500 bg-white"
                  : "border-gray-200 hover:border-lime-400 hover:bg-[#fefef8]"
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${
                    isSelected ? "border-black" : "border-gray-400"
                  }`}
                >
                  {isSelected && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
                </div>
                <span className="text-gray-800 font-medium">{option}</span>
              </div>

              {isOthers && isSelected && (
                <div className="mt-2">
                  <input
                    type="text"
                    placeholder="Ex. G+4"
                    value={customFloors}
                    onChange={handleCustomChange}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm outline-none w-full focus:ring-1 focus:ring-lime-500"
                  />
                  {inputError && (
                    <p className="text-red-500 text-xs mt-1">{inputError}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 border border-black rounded-lg text-black hover:bg-gray-100 text-sm"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={
            !selectedFloors ||
            (selectedFloors === "Others" && !validateInput(customFloors.trim()))
          }
          className={`px-6 py-2 rounded-lg font-medium flex items-center gap-1 text-sm ${
            !selectedFloors ||
            (selectedFloors === "Others" && !validateInput(customFloors.trim()))
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-900"
          }`}
        >
          Next <span className="text-lg leading-none">›</span>
        </button>
      </div>
    </div>
  );
};

export default SelectFloorsStep;
