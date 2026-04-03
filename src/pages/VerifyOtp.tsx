import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "react-router-dom";
import API from "@/lib/api";

const VerifyOtp = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const emailFromState = location.state?.email || "";
  const [email] = useState(emailFromState); // or get from previous step
  const { login } = useAuth();
  const navigate = useNavigate();
  const [otpArray, setOtpArray] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  
  useEffect(() => {
  if (timer === 0) {
    setCanResend(true);
    return;
  }
  const interval = setInterval(() => {
    setTimer((prev) => prev - 1);
  }, 1000);
  return () => clearInterval(interval);
}, [timer]);

  const handleChange = (value: string, index: number) => {
  if (!/^[0-9]?$/.test(value)) return;

  const newOtp = [...otpArray];
  newOtp[index] = value;
  setOtpArray(newOtp);




  // Move to next input
  if (value && index < 5) {
    document.getElementById(`otp-${index + 1}`)?.focus();
  }
};

const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
  if (e.key === "Backspace" && !otpArray[index] && index > 0) {
    document.getElementById(`otp-${index - 1}`)?.focus();
  }
};

const otp = otpArray.join("");

useEffect(() => {
  if (otp.length === 6 && !loading) {
    handleVerify();
  }
}, [otp]);

  const handleVerify = async () => {
    try {
      setLoading(true);
      
      const res = await API.post("/auth/verify-otp", {
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
      }
    );

      console.log(res.data);

      // Save token
      if (!res.data?.access_token) {
  alert("No token received from server");
  return;
}

login(res.data.access_token);

      alert("OTP Verified ✅");

      // redirect
      navigate("/onboarding");

    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Invalid OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div
    style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#0f172a",
    }}
  >
    <div
      style={{
        padding: "30px",
        borderRadius: "12px",
        backgroundColor: "#1e293b",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        textAlign: "center",
        minWidth: "300px",
      }}
    >
      <h2 style={{ color: "white", marginBottom: "10px" }}>
        Verify OTP
      </h2>

      <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
        {email}
      </p>

      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        {otpArray.map((digit, index) => (
          <input
            key={index}
            id={`otp-${index}`}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={{
              width: "40px",
              height: "50px",
              fontSize: "20px",
              textAlign: "center",
              border: "1px solid #ccc",
              borderRadius: "8px",
              color: "black",
              backgroundColor: "white",
            }}
          />
        ))}
      </div>

      <button
        onClick={handleVerify}
        disabled={otp.length !== 6 || loading}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: loading ? "#64748b" : "#3b82f6",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>
      <p style={{ marginTop: "10px", color: "#94a3b8" }}>
  {canResend ? (
    <span
      style={{ color: "#3b82f6", cursor: "pointer" }}
      onClick={async () => {
  try {
    setTimer(30);
    setCanResend(false);

    await axios.post("http://localhost:3000/auth/resend-otp", {
      email,
    });

    alert("OTP resent 📩");
  } catch (err) {
    alert("Failed to resend OTP");
  }
}}
    >
      Resend OTP
    </span>
  ) : (
    `Resend in ${timer}s`
  )}
</p>
    </div>
  </div>
);
};

export default VerifyOtp;