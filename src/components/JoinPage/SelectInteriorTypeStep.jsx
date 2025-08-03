import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../../context/FormContext";


const SelectInteriorTypeStep = () => {
  const navigate = useNavigate();
const { formData, setFormData } = useFormData();

  // console.log(formData);

  const [selectedOption, setSelectedOption] = useState(formData.interior || "");
  const [roomCount, setRoomCount] = useState(formData.selectedRooms || "");
  const [bathroomProvision, setBathroomProvision] = useState(formData.bathroomProvision || "");
  const [roomTypes, setRoomTypes] = useState(formData.roomTypes || []);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [customDescription, setCustomDescription] = useState("");

  const isCustom = selectedOption === "Custom BHK";

  const roomCountOptions = [
    "1 Room", "2 Rooms", "3 Rooms", "4 Rooms", "5 Rooms", "7+ Rooms"
  ];
  const bathroomOptions = [
    "All attached bathroom",
    "Attached for master bedroom with one common",
    "All attached with 1 common",
    "Only 1 common bathroom"
  ];
  const roomTypeOptions = [
    "Stair-Case Built Inside",
    "Pooja Room",
    "Car Parking",
    "Store Room",
    "Balcony",
    "Portico",
    "Extra Sump",
    "OTS Provision",
    "Others: Please Mention"
  ];

  const toggleRoomType = (type) => {
    setRoomTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const isNextDisabled = () => {
    if (!selectedOption) return true;
    if (isCustom) {
      return !(
        roomCount &&
        bathroomProvision &&
        roomTypes.length > 0 &&
        customDescription.trim()
      );
    }
    return !customDescription.trim();
  };

  const handleNext = () => {
    if (isNextDisabled()) return;

    setFormData({
      ...formData,
      interior: selectedOption,
      selectedRooms: isCustom ? roomCount : "",
      bathroomProvision: isCustom ? bathroomProvision : "",
      roomTypes: isCustom ? roomTypes : [],
      customDescription: customDescription.trim()
    });

    navigate("/create-account");
  };

  const displayRoomTypes = () => {
    if (roomTypes.length === 0) return "Select";
    const first = roomTypes[0].length > 22 ? roomTypes[0].slice(0, 19) + "..." : roomTypes[0];
    return roomTypes.length > 1 ? `${first} +${roomTypes.length - 1} more` : first;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-white relative text-sm">
      <button className="absolute top-5 right-5 text-xl font-bold text-black">×</button>

      <div className="mb-4">
        <span className="bg-zinc-900 text-lime-400 text-xs font-bold px-3 py-1 rounded-md">
          Step 5/7
        </span>
      </div>

      <h1 className="text-xl md:text-2xl font-semibold mb-10 text-center">
        Select Interior Type
      </h1>

      <div className="flex flex-col gap-4 w-full max-w-md mb-6">
        {["Standard 1 BHK", "Standard 2 BHK", "Standard 3 BHK", "Custom BHK"].map((option) => {
          const isSelected = selectedOption === option;
          return (
            <div
              key={option}
              onClick={() => setSelectedOption(option)}
              className={`flex flex-col px-4 py-3 rounded-xl cursor-pointer border transition duration-300 ${
                isSelected
                  ? "border-[#C3D200] bg-white"
                  : "border-gray-200 hover:border-lime-400 hover:bg-[#fefef8]"
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${
                    isSelected ? "border-black bg-white" : "border-gray-400 bg-white"
                  }`}
                >
                  {isSelected && <div className="w-3 h-3 bg-black rounded-full" />}
                </div>
                <span className="text-black font-medium text-base">{option}</span>
              </div>

              {option === "Custom BHK" && isSelected && (
                <div className="flex flex-col gap-4 mt-4 text-sm text-black">
                  <div className="flex justify-between items-center w-full gap-2">
                    <label className="text-[16px] font-medium w-1/2">Choose Rooms Required</label>
                    <select
                      value={roomCount}
                      onChange={(e) => setRoomCount(e.target.value)}
                      className="w-1/2 border border-gray-300 rounded-md px-3 py-2 text-sm outline-none text-black"
                    >
                      <option value="" disabled hidden>Select</option>
                      {roomCountOptions.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-between items-center w-full gap-2">
                    <label className="text-[16px] font-medium w-1/2">Choose Bathroom Provision</label>
                    <select
                      value={bathroomProvision}
                      onChange={(e) => setBathroomProvision(e.target.value)}
                      className="w-1/2 border border-gray-300 rounded-md px-3 py-2 text-sm outline-none text-black"
                    >
                      <option value="" disabled hidden>Select</option>
                      {bathroomOptions.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-between items-center w-full gap-2 relative z-10">
                    <label className="text-[16px] font-medium w-1/2">Choose Room types</label>
                    <div className="relative w-1/2" onClick={() => setDropdownOpen((prev) => !prev)}>
                      <div className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm cursor-pointer flex justify-between items-center">
                        {displayRoomTypes()}
                        <svg
                          className={`w-4 h-4 ml-2 transform transition-transform ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>

                      {dropdownOpen && (
                        <div
                          className="absolute bottom-full mb-2 w-full bg-white border border-gray-300 rounded-md shadow-lg z-50"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {roomTypeOptions.map((type) => {
                            const isDisabled = type === "Others: Please Mention";
                            return (
                              <label
                                key={type}
                                className={`flex items-center px-4 py-2 text-sm cursor-pointer ${
                                  isDisabled ? "text-gray-400 cursor-not-allowed" : "hover:bg-gray-100"
                                }`}
                                onClick={() => {
                                  if (!isDisabled) toggleRoomType(type);
                                }}
                              >
                                <input
                                  type="checkbox"
                                  checked={roomTypes.includes(type)}
                                  disabled={isDisabled}
                                  onChange={() => {}}
                                  className="mr-2"
                                />
                                {type}
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <textarea
        placeholder="A Brief about your construction"
        value={customDescription}
        onChange={(e) => setCustomDescription(e.target.value)}
        rows={3}
        className="border border-gray-300 rounded-md px-3 py-2 mb-6 text-sm outline-none w-full max-w-md resize-none focus:ring-1 focus:ring-lime-500"
      />

      <div className="flex gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 border border-black rounded-lg text-black hover:bg-gray-100 text-sm"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={isNextDisabled()}
          className={`px-6 py-2 rounded-lg font-medium flex items-center gap-1 text-sm ${
            isNextDisabled()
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

export default SelectInteriorTypeStep;
