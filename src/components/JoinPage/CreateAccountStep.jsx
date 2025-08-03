import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../../context/FormContext";
import axios from "axios";

const CreateAccountStep = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [mobileError, setMobileError] = useState("");

  const navigate = useNavigate();
  const { formData } = useFormData();

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setMobile(value);
    setMobileError(value.length !== 10 ? "Mobile number must be exactly 10 digits." : "");
  };

  const validatePassword = (value) => {
    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    setPasswordError(
      !strongRegex.test(value)
        ? "Password must be at least 8 characters, include uppercase, lowercase, number & special character."
        : ""
    );
  };

  function transformFormData(formData, username, email, password, mobile) {
    return {
      name: username,
      email: email,
      password: password,
      contactNumber: mobile,
      projectData: {
        buildingType: formData.buildingType,
        plotsize: {
          length: {
            measurement: Number(formData.plotDetails.length),
            unit: formData.plotDetails.unitLength
          },
          width: {
            measurement: Number(formData.plotDetails.width),
            unit: formData.plotDetails.unitWidth
          },
          totalSqft: Number((formData.plotDetails.area || "0").replace(/,/g, ''))
        },
        buildingSize: {
          length: {
            measurement: Number(formData.buildingDetails.length),
            unit: formData.buildingDetails.unitLength
          },
          width: {
            measurement: Number(formData.buildingDetails.width),
            unit: formData.buildingDetails.unitWidth
          },
          totalSqft: Number((formData.buildingDetails.area || "0").replace(/,/g, ''))
        },
        buildingFace: formData.buildingFacing || formData.facing || "",
        noOfFloors: formData.noOfFloors || formData.floors || "",
        interiorType: {
          standard: formData.interior === "Standard BHK" ? formData.selectedRooms : "",
          custom: formData.interior === "Custom BHK" ? {
            roomCount: formData.roomTypes?.length || 0,
            bathroom: formData.bathroomProvision,
            roomType: formData.roomTypes || []
          } : {},
          description: formData.customDescription || ""
        }
      }
    };
  }

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    validatePassword(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mobile.length !== 10 || passwordError) return;

    const transformedForm = transformFormData(formData, username, email, password, mobile);
    console.log(transformedForm, "formData");

    try {
      const response = await axios.post(
        "http://192.168.1.5:5008/auth/register/client",
        transformedForm
      );

      const { token, role, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("user", JSON.stringify(user));

      navigate("/home");

    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 relative">
      <button className="absolute top-5 right-5 text-xl font-bold text-black">×</button>

      <div className="w-full max-w-md text-center">
        <div className="mb-4">
          <span className="bg-black text-lime-400 text-xs font-bold px-3 py-1 rounded-md">
            Step 6/7
          </span>
        </div>

        <h1 className="text-2xl font-semibold mb-8">Create an account</h1>

        <form className="space-y-4 text-left" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              placeholder="Full Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-lime-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={handlePasswordChange}
                placeholder="Setup your password"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-lime-500 outline-none pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
            {passwordError && <p className="text-xs text-red-500 mt-1">{passwordError}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email ID</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ex. johndoe@gmail.com"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-lime-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Mobile</label>
            <input
              type="tel"
              value={mobile}
              onChange={handleMobileChange}
              placeholder="10-digit mobile number"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-lime-500 outline-none"
              required
            />
            {mobileError && <p className="text-xs text-red-500 mt-1">{mobileError}</p>}
          </div>

          <p className="text-xs text-gray-500 mt-2">
            By registering you agree to the{" "}
            <a href="#" className="text-lime-600 font-semibold">Terms & Conditions</a> and{" "}
            <a href="#" className="text-lime-600 font-semibold">Privacy Policy</a>.
          </p>

          <button
            type="submit"
            className="w-full bg-lime-400 hover:bg-lime-500 text-black font-medium py-2 mt-4 rounded-md transition"
          >
            Create account and proceed
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-xs text-gray-500">or, sign up with</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        <div className="flex justify-center space-x-4">
          <SocialButton icon="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" />
          <SocialButton icon="https://www.svgrepo.com/show/452196/facebook-1.svg" alt="Facebook" />
          <SocialButton icon="https://www.svgrepo.com/show/452210/apple.svg" alt="Apple" />
        </div>
      </div>
    </div>
  );
};

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223a10.477 10.477 0 00-.97 1.28C2.314 10.391 2 11 2 11s2.5 6 10 6c2.21 0 4.21-.774 5.747-2.027M9.872 9.872a3 3 0 114.243 4.243m1.485-1.485a3 3 0 01-4.243-4.243m4.95 4.95L21 21m-2.121-2.121l-13.758-13.758" />
  </svg>
);

const SocialButton = ({ icon, alt }) => (
  <button className="border border-gray-300 rounded-md p-3 hover:bg-gray-50">
    <img src={icon} alt={alt} className="h-5 w-5" />
  </button>
);

export default CreateAccountStep;
