
import React, { useContext, useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import { signupApi } from "../services/authServices";


const SignUp = () => {
  const { signup, verifyOtp } = useContext(AuthContext)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    job: "",
    gender: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState("auth");
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "contact") {
      if (![...value].every((ch) => ch >= "0" && ch <= "9")) {
        setError("Only numbers are allowed in contact number.");
        return;
      }
      setError("");
    }

    setFormData({ ...formData, [name]: value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    if (formData.contact.length !== 10) {
      setError("Contact number must be exactly 10 digits.");
      return;
    }

    const data = await signup(formData);
    console.log(data,878);
    setStep("otp"); // move to otp step after success
    
  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || "Something went wrong. Try again!");
  }
};



  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await verifyOtp({
        email: formData.email,
        otp,
      });

      if (res.data.token) {
        alert("🎉 Email verified successfully!");
        setStep("auth");
        setOtp("");
        setError("");
        navigate("/login"); 
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    }
  };

  const handleResendOtp = async () => {
    try {
      const res = await axios.post(`${API_URL}/resend-otp`, { email: formData.email });
      alert(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend OTP");
    }
  };

  return (
    <div className="w-screen min-h-screen flex items-center justify-center bg-gradient-to-r from-violet-500 to-purple-500 px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* 🔹 Registration Form */}
        {step === "auth" && (
          <>
            <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
              User Registration
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input type="text" name="name" placeholder="Full Name"
                value={formData.name} onChange={handleChange} required
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
              />
              <input type="tel" name="contact" placeholder="Contact Number"
                value={formData.contact} onChange={handleChange} maxLength="10" required
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
              />
              <input type="text" name="job" placeholder="Job Title"
                value={formData.job} onChange={handleChange} required
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
              />
              <select name="gender" value={formData.gender} onChange={handleChange} required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-600"
              >
                <option value="">-- Select Gender --</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>

              <input type="email" name="email" placeholder="Email Address"
                value={formData.email} onChange={handleChange} required
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
              />

              <div className="relative">
                <input type={showPassword ? "text" : "password"} name="password"
                  placeholder="Password" value={formData.password}
                  onChange={handleChange} required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 pr-12"
                />
                <span
                  className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button type="submit"
                className="w-full py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg"
              >
                Register
              </button>
            </form>

            <p className="text-center text-[18px] text-gray-600 mt-4">
              Already registered?{" "}
              <a href="/login" className="text-indigo-600 cursor-pointer hover:underline">
                Login here
              </a>
            </p>
          </>
        )}

        {/* 🔹 OTP Form */}
        {step === "otp" && (
          <>
            <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">Verify OTP</h2>
            <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
              <input type="text" name="otp" placeholder="Enter OTP"
                value={otp} onChange={(e) => setOtp(e.target.value)} required
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button type="submit"
                className="w-full py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg"
              >
                Verify OTP
              </button>
            </form>

            <p className="text-center text-[18px] text-gray-600 mt-4">
              Didn’t get OTP?{" "}
              <span className="text-indigo-600 cursor-pointer hover:underline" onClick={handleResendOtp}>
                Resend OTP
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default SignUp;

