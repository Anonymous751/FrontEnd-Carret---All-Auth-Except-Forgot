// src/pages/VerifyEmailPage.jsx
import { useRef, useState } from "react";
import { useLocation, useNavigate, NavLink } from "react-router-dom";
import { Mail } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { verifyEmail as verifyEmailAPI } from "../../api/auth.api.js";

// -----------------------------
// Validation Schema
// -----------------------------
const VerifyEmailSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  otp: Yup.array()
    .of(
      Yup.string()
        .matches(/^\d$/, "Must be a number")
        .required("Required")
    )
    .required("OTP is required")
    .min(6, "OTP must be 6 digits"),
});

const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = location.state?.email || "";
  const [error, setError] = useState("");

  const otpRefs = useRef([]);

  // Auto-focus next OTP input
  const handleOtpChange = (e, index, setFieldValue) => {
    const val = e.target.value;
    if (/^\d*$/.test(val)) {
      setFieldValue(`otp[${index}]`, val);
      if (val && index < 5) otpRefs.current[index + 1].focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 bg-[var(--color-bg)] transition-colors duration-500">
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl shadow-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
        <h2 className="text-3xl font-extrabold mb-10 text-center text-[var(--color-primary)]">
          Verify Email with OTP
        </h2>

        <Formik
          initialValues={{ email: emailFromState, otp: Array(6).fill("") }}
          validationSchema={VerifyEmailSchema}
       onSubmit={async (values, { setSubmitting }) => {
  setError("");
  try {
    const otpToken = values.otp.join(""); // combine the 6 digits
    await verifyEmailAPI({ email: values.email, otp: otpToken }); // pass both email & otp
    alert("Email verified successfully!");
    navigate("/login"); // redirect to login
  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || "Invalid OTP");
  } finally {
    setSubmitting(false);
  }
}}
        >
          {({ isSubmitting, setFieldValue, values }) => (
            <Form className="space-y-6">

              {/* Email */}
              <div className="flex flex-col">
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-secondary)]" size={20} />
                  <Field
                    type="email"
                    name="email"
                    value={values.email}
                
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--color-border)] 
                               bg-[var(--color-bg)]/60 text-gray-500  focus:border-[var(--color-primary)] 
                               focus:ring-2 focus:ring-[var(--color-primary)] outline-none transition-all duration-300"
                  />
                </div>
                <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              {/* OTP */}
              <div className="flex flex-col">
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">OTP</label>
                <div className="flex gap-2 justify-between">
                  {values.otp.map((_, index) => (
                    <Field
                      key={index}
                      type="text"
                      name={`otp[${index}]`}
                      maxLength={1}
                      innerRef={(el) => (otpRefs.current[index] = el)}
                      onChange={(e) => handleOtpChange(e, index, setFieldValue)}
                      className="w-12 sm:w-14 h-12 sm:h-14 text-center rounded-xl border border-[var(--color-border)]
                                 bg-[var(--color-bg)]/60 text-[var(--color-text)] focus:border-[var(--color-primary)] 
                                 focus:ring-2 focus:ring-[var(--color-primary)] outline-none transition-all duration-300"
                    />
                  ))}
                </div>
                {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(37,99,235,0.7)" }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]
                           text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-500"
              >
                {isSubmitting ? "Verifying..." : "Verify Email"}
              </motion.button>
            </Form>
          )}
        </Formik>

        {/* Extra Links */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between text-sm text-[var(--color-secondary)] gap-2 sm:gap-0">
          <NavLink to="/login" className="hover:text-[var(--color-primary)] transition-colors text-center sm:text-left">
            Back to Login
          </NavLink>
          <NavLink to="/register" className="hover:text-[var(--color-accent)] transition-colors text-center sm:text-right">
            Create Account
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
