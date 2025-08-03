import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../../context/FormContext"; // ✅ Only this is needed

const PlanMeasurementStep = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormData();

  // console.log(formData);

  const [plotLength, setPlotLength] = useState("");
  const [plotWidth, setPlotWidth] = useState("");
  const [plotUnit1, setPlotUnit1] = useState("ft");
  const [plotUnit2, setPlotUnit2] = useState("ft");

  const [buildingLength, setBuildingLength] = useState("");
  const [buildingWidth, setBuildingWidth] = useState("");
  const [buildingUnit1, setBuildingUnit1] = useState("ft");
  const [buildingUnit2, setBuildingUnit2] = useState("ft");

  const isNextEnabled =
    plotLength && plotWidth && buildingLength && buildingWidth;

  const getSqft = (length, width) => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    if (!isNaN(l) && !isNaN(w)) {
      return (l * w).toLocaleString();
    }
    return "0";
  };

  const handleNext = () => {
    if (!isNextEnabled) return;

    updateFormData("plotDetails", {
      length: plotLength,
      width: plotWidth,
      unitLength: plotUnit1,
      unitWidth: plotUnit2,
      area: getSqft(plotLength, plotWidth),
    });

    updateFormData("buildingDetails", {
      length: buildingLength,
      width: buildingWidth,
      unitLength: buildingUnit1,
      unitWidth: buildingUnit2,
      area: getSqft(buildingLength, buildingWidth),
    });

    navigate("/building-facing");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 relative text-sm">
      <button className="absolute top-5 right-5 text-xl text-black font-bold">×</button>

      <div className="mb-3">
        <span className="bg-zinc-900 text-lime-400 text-xs font-bold px-3 py-1 rounded-md">
          Step 2/7
        </span>
      </div>

      <h1 className="text-xl md:text-2xl font-semibold mb-10 text-center">
        Plan Measurements
      </h1>

      {/* Plot Size */}
      <div className="w-full max-w-2xl mb-6 border border-gray-300 rounded-xl px-6 py-4">
        <div className="flex items-center gap-3">
          <label className="text-black font-medium whitespace-nowrap w-[90px]">
            Plot Size:
          </label>

          {/* Length */}
          <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-full">
            <span className="bg-gray-100 px-3 py-2 text-xs text-gray-700">LENGTH</span>
            <input
              type="text"
              inputMode="decimal"
              value={plotLength}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d*\.?\d*$/.test(val)) setPlotLength(val);
              }}
              placeholder="0"
              className="w-full px-3 py-2 text-xs text-gray-800 focus:outline-none"
            />
            <select
              value={plotUnit1}
              onChange={(e) => setPlotUnit1(e.target.value)}
              className="bg-white text-xs px-2 py-2 focus:outline-none"
            >
              <option value="ft">ft</option>
              <option value="m">m</option>
            </select>
          </div>

          {/* Width */}
          <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-full">
            <span className="bg-gray-100 px-3 py-2 text-xs text-gray-700">WIDTH</span>
            <input
              type="text"
              inputMode="decimal"
              value={plotWidth}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d*\.?\d*$/.test(val)) setPlotWidth(val);
              }}
              placeholder="0"
              className="w-full px-3 py-2 text-xs text-gray-800 focus:outline-none"
            />
            <select
              value={plotUnit2}
              onChange={(e) => setPlotUnit2(e.target.value)}
              className="bg-white text-xs px-2 py-2 focus:outline-none"
            >
              <option value="ft">ft</option>
              <option value="m">m</option>
            </select>
          </div>

          <span className="text-xs font-medium text-black text-right whitespace-nowrap min-w-[80px]">
            {getSqft(plotLength, plotWidth)} sqft
          </span>
        </div>
      </div>

      {/* Building Size */}
      <div className="w-full max-w-2xl mb-6 border border-gray-300 rounded-xl px-6 py-4">
        <div className="flex items-center gap-3">
          <label className="text-black font-medium whitespace-nowrap w-[90px]">
            Building Size:
          </label>

          {/* Length */}
          <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-full">
            <span className="bg-gray-100 px-3 py-2 text-xs text-gray-700">LENGTH</span>
            <input
              type="text"
              inputMode="decimal"
              value={buildingLength}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d*\.?\d*$/.test(val)) setBuildingLength(val);
              }}
              placeholder="0"
              className="w-full px-3 py-2 text-xs text-gray-800 focus:outline-none"
            />
            <select
              value={buildingUnit1}
              onChange={(e) => setBuildingUnit1(e.target.value)}
              className="bg-white text-xs px-2 py-2 focus:outline-none"
            >
              <option value="ft">ft</option>
              <option value="m">m</option>
            </select>
          </div>

          {/* Width */}
          <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-full">
            <span className="bg-gray-100 px-3 py-2 text-xs text-gray-700">WIDTH</span>
            <input
              type="text"
              inputMode="decimal"
              value={buildingWidth}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d*\.?\d*$/.test(val)) setBuildingWidth(val);
              }}
              placeholder="0"
              className="w-full px-3 py-2 text-xs text-gray-800 focus:outline-none"
            />
            <select
              value={buildingUnit2}
              onChange={(e) => setBuildingUnit2(e.target.value)}
              className="bg-white text-xs px-2 py-2 focus:outline-none"
            >
              <option value="ft">ft</option>
              <option value="m">m</option>
            </select>
          </div>

          <span className="text-xs font-medium text-black text-right whitespace-nowrap min-w-[80px]">
            {getSqft(buildingLength, buildingWidth)} sqft
          </span>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 border border-black rounded-lg text-black hover:bg-gray-100 text-sm"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!isNextEnabled}
          className={`px-6 py-2 rounded-lg font-medium flex items-center gap-1 text-sm ${
            isNextEnabled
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

export default PlanMeasurementStep;
