import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    setStatus("Sending...");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("Message sent successfully!");

      // Reset the form after successful submission
      form.current.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="portfolio-section">
      <div className="section-container">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Contact
          </p>

          <h2 className="max-w-3xl text-4xl font-bold sm:text-6xl">
            Let's build something
            <span className="text-cyan-400"> great.</span>
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          <div>
            <p className="max-w-lg text-lg leading-8 text-gray-500">
              Whether you're a recruiter, developer, founder or someone with
              an interesting idea, feel free to reach out. I'm always open to
              meaningful conversations and opportunities.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl border border-white/10 p-4 text-cyan-400">
                  <FiMail />
                </div>

                <div>
                  <p className="text-xs text-gray-600">Email</p>
                  <p className="text-sm text-gray-300">
                    siddharthrao399@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-2xl border border-white/10 p-4 text-cyan-400">
                  <FiMapPin />
                </div>

                <div>
                  <p className="text-xs text-gray-600">Location</p>
                  <p className="text-sm text-gray-300">
                    Noida , India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 md:p-10"
          >
            <div className="grid gap-5">

              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400"
              />

              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400"
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Tell me about your opportunity..."
                required
                className="resize-none rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-6 py-4 font-bold text-black transition hover:bg-cyan-300"
              >
                Send Message
                <FiSend />
              </button>

              {status && (
                <p className="text-center text-sm text-cyan-300">
                  {status}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}