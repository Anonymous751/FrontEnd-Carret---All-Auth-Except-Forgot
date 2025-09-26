// src/pages/LoginPage.jsx
import { Mail, Lock } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";

// -----------------------------
// Validation schema
// -----------------------------
const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email format").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

// -----------------------------
// Input component
// -----------------------------
const InputField = ({ label, name, type = "text", placeholder, icon: Icon }) => (
  <div className="flex flex-col">
    <label className="mb-1 font-medium text-[var(--color-role-text)]">{label}</label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-role-hover)]" size={20} />}
      <Field
        type={type}
        name={name}
        placeholder={placeholder}
        className={`w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--color-role-hover)]
                    bg-[var(--color-role-surface)] text-[var(--color-role-text)]
                    focus:outline-none focus:ring-2 focus:ring-[var(--color-role-primary)]
                    transition-all duration-300`}
      />
    </div>
    <ErrorMessage name={name} component="div" className="text-red-500 text-sm mt-1" />
  </div>
);

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (values, { setSubmitting, setFieldError }) => {
    try {
      const res = await login(values.email, values.password);
      if (res.success) {
        const role = res.user.role;
        if (role === "admin") navigate("/admin");
        else if (role === "recruiter") navigate("/recruiter");
        else navigate("/seeker");
      } else {
        setFieldError("email", res.message || "Login failed");
      }
    } catch (err) {
      setFieldError("email", "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-6 pt-28 bg-[var(--color-role-surface)] text-[var(--color-role-text)]">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg bg-[var(--color-role-surface)] border border-[var(--color-role-hover)]">
        <h2 className="text-3xl font-bold text-center text-[var(--color-role-primary)] mb-8">Welcome Back</h2>

        <Formik initialValues={{ email: "", password: "" }} validationSchema={LoginSchema} onSubmit={handleLogin}>
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              <InputField label="Email" name="email" type="email" placeholder="abc123@gmail.com" icon={Mail} />
              <InputField label="Password" name="password" type="password" placeholder="********" icon={Lock} />

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(37,99,235,0.7)" }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[var(--color-role-primary)] to-[var(--color-role-primary-dark)]
                           text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-500 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </motion.button>
            </Form>
          )}
        </Formik>

        <div className="mt-6 flex justify-between text-sm text-[var(--color-role-hover)]">
          <NavLink to="/forgot-password" className="hover:text-[var(--color-role-primary)] transition-colors">
            Forgot Password?
          </NavLink>
          <NavLink to="/register" className="hover:text-[var(--color-role-primary-dark)] transition-colors">
            Create Account
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
