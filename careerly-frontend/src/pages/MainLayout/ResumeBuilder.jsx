import { useState, useRef } from "react";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    education: [{ school: "", degree: "", year: "" }],
    experience: [{ company: "", role: "", duration: "", desc: "" }],
    skills: [""],
    projects: [{ name: "", desc: "", link: "" }],
  });

  const resumeRef = useRef();

  const handleChange = (section, index, field, value) => {
    const updated = { ...resumeData };
    if (index !== undefined) updated[section][index][field] = value;
    else updated[section][field] = value;
    setResumeData(updated);
  };

  const handleAdd = (section) => {
    const updated = { ...resumeData };
    if (section === "education") updated.education.push({ school: "", degree: "", year: "" });
    if (section === "experience") updated.experience.push({ company: "", role: "", duration: "", desc: "" });
    if (section === "skills") updated.skills.push("");
    if (section === "projects") updated.projects.push({ name: "", desc: "", link: "" });
    setResumeData(updated);
  };

  const exportPDF = () => {
    const input = resumeRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = 210;
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${resumeData.name || "resume"}.pdf`);
    });
  };

  return (
    <div
      className="min-h-screen p-8 transition-colors duration-500"
      style={{ backgroundColor: "var(--color-role-surface)", color: "var(--color-role-text)" }}
    >
      <h1
        className="text-4xl font-bold text-center mb-10"
        style={{ color: "var(--color-role-primary)" }}
      >
        Resume Builder
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* --------- Form --------- */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {/* Personal Info */}
          <div
            className="p-4 rounded-xl shadow-md transition-colors duration-300"
            style={{ backgroundColor: "var(--color-role-surface)", border: `2px solid var(--color-role-primary)` }}
          >
            <h2 className="text-2xl font-semibold mb-4" style={{ color: "var(--color-role-primary-dark)" }}>
              Personal Info
            </h2>
            {["name", "email", "phone", "linkedin", "github"].map((field) => (
              <input
                key={field}
                type="text"
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={resumeData[field]}
                onChange={(e) => handleChange("personal", undefined, field, e.target.value)}
                className="w-full mb-3 p-2 rounded-md border transition-colors duration-300"
                style={{
                  backgroundColor: "var(--color-role-surface)",
                  color: "var(--color-role-text)",
                  borderColor: "var(--color-role-primary)",
                }}
              />
            ))}
          </div>

          {/* Education */}
          <div
            className="p-4 rounded-xl shadow-md transition-colors duration-300"
            style={{ backgroundColor: "var(--color-role-surface)", border: `2px solid var(--color-role-primary)` }}
          >
            <h2 className="text-2xl font-semibold mb-4" style={{ color: "var(--color-role-primary-dark)" }}>
              Education
            </h2>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="space-y-2 mb-3">
                {["school", "degree", "year"].map((field) => (
                  <input
                    key={field}
                    type="text"
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={edu[field]}
                    onChange={(e) => handleChange("education", i, field, e.target.value)}
                    className="w-full p-2 rounded-md border transition-colors duration-300"
                    style={{
                      backgroundColor: "var(--color-role-surface)",
                      color: "var(--color-role-text)",
                      borderColor: "var(--color-role-primary-dark)",
                    }}
                  />
                ))}
              </div>
            ))}
            <button
              onClick={() => handleAdd("education")}
              className="mt-2 px-4 py-2 rounded-md bg-gradient-to-r from-[var(--color-role-primary)] to-[var(--color-role-primary-dark)] text-white font-semibold shadow-md transition-transform duration-300 hover:scale-105"
            >
              Add Education
            </button>
          </div>
        </motion.div>

        {/* --------- Resume Preview --------- */}
        <motion.div
          ref={resumeRef}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-xl shadow-lg overflow-auto transition-colors duration-300"
          style={{ backgroundColor: "var(--color-role-surface)", border: `2px solid var(--color-role-primary)` }}
        >
          <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--color-role-primary-dark)" }}>
            {resumeData.name || "Your Name"}
          </h2>
          <p>{resumeData.email || "email@example.com"} | {resumeData.phone || "1234567890"}</p>
          <p>LinkedIn: {resumeData.linkedin || "-"}</p>
          <p>GitHub: {resumeData.github || "-"}</p>

          <hr className="my-4 border-gray-300 dark:border-gray-600" />

          <h3 className="text-2xl font-semibold mb-2" style={{ color: "var(--color-role-primary)" }}>Education</h3>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2 p-2 rounded-md" style={{ backgroundColor: "var(--color-role-hover)" }}>
              <p className="font-semibold">{edu.school || "School/College"} - {edu.degree || "Degree"}</p>
              <p>{edu.year || "Year"}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={exportPDF}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-[var(--color-role-primary)] to-[var(--color-role-primary-dark)] text-white font-bold shadow-lg transition-transform duration-300 hover:scale-105"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
};

export default ResumeBuilder;
