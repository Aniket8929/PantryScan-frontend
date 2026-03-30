import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hook/useAuth";

const OTP_LENGTH = 6;
const OTP_RESEND_COOLDOWN = 30;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <p className="text-red-500 text-sm mt-1">{message}</p>
  );
}

function LoadingSpinner() {
  return (
    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
  );
}

export default function SignIn() {
  const { sendOtp, verifyOtp ,setUser} = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  const inputRefs = useRef([]);
  const cooldownRef = useRef(null);
  const isVerifyingRef = useRef(false);

  useEffect(() => {
    if (step === "otp") {
      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    }
  }, [step]);

  useEffect(() => {
    return () => clearInterval(cooldownRef.current);
  }, []);

  const clearError = () => setError("");

  const startResendCooldown = useCallback(() => {
    clearInterval(cooldownRef.current);

    setResendCooldown(OTP_RESEND_COOLDOWN);

    cooldownRef.current = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(cooldownRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const validateEmail = (value) => {
    if (!value.trim()) return "Email is required";
    if (!EMAIL_REGEX.test(value)) return "Enter a valid email";
    return null;
  };

  // ✅ SEND OTP
  const handleSendOtp = async () => {
    if (loading) return;

    const errMsg = validateEmail(email);
    if (errMsg) {
      setError(errMsg);
      return;
    }

    setLoading(true);
    clearError();

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const res = await sendOtp(normalizedEmail);

      if (res) {
        setEmail(normalizedEmail);
        setStep("otp");
        setOtp(Array(OTP_LENGTH).fill(""));
        startResendCooldown();
      } else {
        setError("Failed to send OTP");
      }
    } catch {
      setError("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ RESEND
  const handleResendOtp = async () => {
    if (resendCooldown > 0 || loading) return;

    setOtp(Array(OTP_LENGTH).fill(""));
    clearError();

    setLoading(true);
    try {
      const res = await sendOtp(email);
      if (res) startResendCooldown();
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.join("").length === OTP_LENGTH && !isVerifyingRef.current) {
      handleVerifyOtp(newOtp.join(""));
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "Enter") handleVerifyOtp();
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    const newOtp = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, i) => (newOtp[i] = char));

    setOtp(newOtp);

    if (pasted.length === OTP_LENGTH) {
      handleVerifyOtp(pasted);
    }
  };

  // ✅ VERIFY
  const handleVerifyOtp = async (overrideOtp) => {
    if (loading || isVerifyingRef.current) return;

    const enteredOtp = overrideOtp ?? otp.join("");

    if (enteredOtp.length !== OTP_LENGTH) {
      setError("Enter full OTP");
      return;
    }

    isVerifyingRef.current = true;
    setLoading(true);

    try {
      const res = await verifyOtp(email, enteredOtp);
      if (res) {
        setUser(res);
        setStep("success");
        setTimeout(() => navigate("/mypantry"), 800);
      } else {
        setError("Invalid OTP");
        setOtp(Array(OTP_LENGTH).fill(""));
      }
    } catch {
      setError("Verification failed");
    } finally {
      setLoading(false);
      isVerifyingRef.current = false;
    }
  };

  const handleBack = () => {
    setStep("email");
    setOtp(Array(OTP_LENGTH).fill(""));
    clearError();
    clearInterval(cooldownRef.current);
    setResendCooldown(0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4 relative">

      {step !== "success" && (
        <button
          onClick={step === "otp" ? handleBack : () => navigate(-1)}
          className="absolute left-4 top-4 px-3 py-2 bg-gray-200 rounded text-sm"
        >
          ← Back
        </button>
      )}

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

        {step === "email" && (
          <>
            <h2 className="text-xl font-bold mb-1">Sign In</h2>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded-lg"
            />
            <ErrorMessage message={error} />

            <button
              onClick={handleSendOtp}
              className="w-full bg-orange-500 text-white py-2.5 mt-4 rounded-lg flex justify-center"
            >
              {loading && <LoadingSpinner />}
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        )}

        {step === "otp" && (
          <>
            <h2 className="text-xl font-bold mb-1">Enter OTP</h2>

            <div className="flex gap-2 mb-2" onPaste={handleOtpPaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputRefs.current[i] = el)}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  maxLength={1}
                  className="w-11 h-13 text-center border rounded-lg"
                />
              ))}
            </div>

            <ErrorMessage message={error} />

            <button
              onClick={() => handleVerifyOtp()}
              className="w-full bg-green-500 text-white py-2.5 mt-4 rounded-lg flex justify-center"
            >
              {loading && <LoadingSpinner />}
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <div className="mt-4 text-center text-sm">
              <button onClick={handleResendOtp}>
                {resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : "Resend OTP"}
              </button>
            </div>
          </>
        )}

        {step === "success" && (
          <div className="text-center">🎉 Login Successful!</div>
        )}
      </div>
    </div>
  );
}