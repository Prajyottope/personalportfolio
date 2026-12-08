import React, { useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { testimonials } from "../constants";
import { FEEDBACK_EMAIL, sendFeedbackEmail } from "../utils/feedbackEmail";
import Toast from "./ui/toast";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.5, 0.75)}
    className="bg-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl xs:w-[320px] w-full border border-neutral-200 shadow-lg shadow-neutral-900/5"
  >
    <p className="text-neutral-900 font-black text-[36px] sm:text-[48px]">✦</p>

    <div className="mt-1">
      <p className="text-neutral-800 tracking-wider text-[15px] sm:text-[18px] leading-relaxed">{testimonial}</p>

      <div className="mt-7 flex justify-between items-center gap-1">
        <div className="flex-1 flex flex-col">
          <p className="text-neutral-900 font-medium text-[15px] sm:text-[16px]">
            <span className="blue-text-gradient">#</span> {name}
          </p>
          <p className="mt-1 text-secondary text-[11px] sm:text-[12px]">
            {designation} — {company}
          </p>
        </div>

        <img
          src={image}
          alt={name}
          className="w-10 h-10 rounded-full object-contain bg-[#E6DEDD] p-1.5"
        />
      </div>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    type: "success",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setToast({
        open: true,
        message: "Please fill in all fields before submitting.",
        type: "error",
      });
      return;
    }

    setLoading(true);

    try {
      await sendFeedbackEmail(form);
      setToast({
        open: true,
        message: "Thank you! Your feedback was sent.",
        type: "success",
      });
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Feedback delivery error:", error);
      window.location.href = `mailto:${FEEDBACK_EMAIL}?subject=Portfolio%20feedback%20from%20${encodeURIComponent(
        form.name
      )}&body=${encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\nFeedback:\n${form.message}`
      )}`;
      setToast({
        open: true,
        message: "Direct message window opened via your email client.",
        type: "success",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {toast.open && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast((current) => ({ ...current, open: false }))}
        />
      )}
      <div className="mt-8 sm:mt-12 bg-white rounded-[20px] overflow-hidden">
        <div
          className={`bg-white rounded-2xl ${styles.padding} min-h-[220px] sm:min-h-[300px]`}
        >
          <motion.div variants={textVariant()}>
            <p className={`text-[#5850ec] ${styles.sectionSubText}`}>
              Core Strengths
            </p>
            <h2 className={styles.sectionHeadText}>Highlights.</h2>
          </motion.div>
        </div>
        <div className={`-mt-14 sm:-mt-20 pb-10 sm:pb-14 ${styles.paddingX} flex flex-wrap gap-5 sm:gap-7`}>
          {testimonials.map((testimonial, index) => (
            <FeedbackCard
              key={testimonial.name}
              index={index}
              {...testimonial}
            />
          ))}
        </div>

        <div className={`${styles.paddingX} pb-10 sm:pb-14`}>
          <div className="max-w-3xl mx-auto bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-lg shadow-neutral-900/5">
            <h3 className="text-2xl font-bold text-neutral-950">Share Your Feedback</h3>
            <p className="mt-2 text-sm text-secondary">
              Tell Prajyot what you think about the portfolio.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 grid gap-4 sm:grid-cols-2"
            >
              <label className="flex flex-col">
                <span className="text-sm font-semibold text-[#5850ec] mb-2">Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="bg-white py-3 px-4 rounded-xl outline-none border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 focus:border-[#5850ec]"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm font-semibold text-[#5850ec] mb-2">Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="bg-white py-3 px-4 rounded-xl outline-none border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 focus:border-[#5850ec]"
                />
              </label>

              <label className="flex flex-col sm:col-span-2">
                <span className="text-sm font-semibold text-[#5850ec] mb-2">Feedback</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Write your feedback..."
                  className="bg-white py-3 px-4 rounded-xl outline-none border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 resize-none focus:border-[#5850ec]"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="sm:col-span-2 justify-self-start bg-gradient-to-r from-blue-600 to-cyan-600 py-3 px-8 rounded-xl text-white font-bold disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Feedback"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Feedbacks, "testimonials");
