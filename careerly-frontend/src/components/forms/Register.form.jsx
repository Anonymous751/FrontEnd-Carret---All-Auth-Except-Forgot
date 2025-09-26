// src/pages/RegisterPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { register as registerUser } from "../../api/auth.api.js";

// -----------------------------
// Regex for validation
// -----------------------------
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,20}$/;

// -----------------------------
// Yup validation schema
// -----------------------------
const RegisterSchema = Yup.object().shape({
  firstName: Yup.string().required("First Name is required").max(80),
  lastName: Yup.string().required("Last Name is required").max(80),
  email: Yup.string()
    .matches(EMAIL_REGEX, "Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
  role: Yup.string()
    .oneOf(["seeker", "recruiter"])
    .required("Role is required"),
  phone: Yup.string()
    .matches(PHONE_REGEX, "Invalid phone number")
    .required("Phone number is required"),
  city: Yup.string().required("City is required"),
  region: Yup.string().required("Region is required"),
  country: Yup.string().required("Country is required"),
  bio: Yup.string().required("Bio is required").max(1000),
  linkedin: Yup.string().url("Must be a valid URL").required("LinkedIn is required"),
  github: Yup.string().url("Must be a valid URL").required("GitHub is required"),
  skills: Yup.string().required("Skills are required"),
});

// -----------------------------
// Reusable Input Component
// -----------------------------
const InputField = ({ label, name, type = "text", placeholder, as = "input", rows }) => (
  <div className="flex flex-col">
    <label className="mb-1 font-medium text-[var(--color-role-text)]">{label}</label>
    <Field
      as={as}
      type={type}
      name={name}
      placeholder={placeholder}
      rows={rows}
      className={`px-4 py-2 rounded-lg border border-[var(--color-role-hover)]
                  bg-[var(--color-role-surface)] text-[var(--color-role-text)]
                  focus:outline-none focus:ring-2 focus:ring-[var(--color-role-primary)]
                  transition resize-none`}
    />
    <ErrorMessage
      name={name}
      component="div"
      className="text-red-500 text-sm mt-1"
    />
  </div>
);

const RegisterPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  return (
    <div className="min-h-screen flex justify-center items-center p-6 pt-28 bg-[var(--color-role-surface)] text-[var(--color-role-text)]">
      <div className="w-full max-w-3xl p-8 rounded-2xl shadow-lg bg-[var(--color-role-surface)]">
        <h2 className="text-3xl font-bold text-[var(--color-role-primary)] mb-6 text-center">
          Create Your Account
        </h2>

        {error && <div className="text-red-500 mb-4 text-center">{error}</div>}
        {success && <div className="text-green-500 mb-4 text-center">{success}</div>}

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
            role: "seeker",
            phone: "",
            city: "",
            region: "",
            country: "",
            bio: "",
            linkedin: "",
            github: "",
            skills: "",
          }}
          validationSchema={RegisterSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            setError("");
            try {
              await registerUser(values);
              setSuccess("Registration successful! Redirecting to login...");
              resetForm();
              setTimeout(() => {
                navigate("/verify-email", { state: { email: values.email } });
              }, 2000);
            } catch (err) {
              console.error(err);
              setError(err.response?.data?.message || "Something went wrong!");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="First Name" name="firstName" placeholder="John" />
              <InputField label="Last Name" name="lastName" placeholder="Doe" />
              <InputField label="Email" name="email" type="email" placeholder="john.doe@example.com" />
              <InputField label="Password" name="password" type="password" placeholder="********" />
              <InputField label="Confirm Password" name="confirmPassword" type="password" placeholder="********" />

              <div className="flex flex-col">
                <label className="mb-1 font-medium text-[var(--color-role-text)]">Role</label>
                <Field
                  as="select"
                  name="role"
                  className={`px-4 py-2 rounded-lg border border-[var(--color-role-hover)]
                              bg-[var(--color-role-surface)] text-[var(--color-role-text)]
                              focus:outline-none focus:ring-2 focus:ring-[var(--color-role-primary)]
                              transition`}
                >
                  <option value="seeker">Seeker</option>
                  <option value="recruiter">Recruiter</option>
                </Field>
                <ErrorMessage name="role" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <InputField label="Phone" name="phone" placeholder="+91 98765 43210" />
              <InputField label="City" name="city" placeholder="New York" />
              <InputField label="Region" name="region" placeholder="NY" />
              <InputField label="Country" name="country" placeholder="USA" />
              <InputField label="Bio" name="bio" as="textarea" rows={3} placeholder="Tell us about yourself..." />
              <InputField label="LinkedIn" name="linkedin" type="url" placeholder="https://linkedin.com/in/username" />
              <InputField label="GitHub" name="github" type="url" placeholder="https://github.com/username" />
              <InputField label="Skills (comma separated)" name="skills" placeholder="React, Node.js, Python" />

              <div className="md:col-span-2 flex justify-center mt-4">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(37,99,235,0.7)" }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[var(--color-role-primary)] to-[var(--color-role-primary-dark)]
                             text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-500"
                >
                  {isSubmitting ? "Registering..." : "Register"}
                </motion.button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default RegisterPage;
