import { useState } from "react";
import toast from "react-hot-toast";
import SectionTitle from "./SectionTitle";
import { socials } from "./HomeSection";

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    const toastId = toast.loading("Sending your message...");

    try {
      const response = await fetch("https://backend-portfolio-k13g.onrender.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok) {
        toast.success("Message sent successfully!", { id: toastId });
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error(
          "Error sending message: " + (result.error || result.message || "Please try again."),
          { id: toastId }
        );
      }
    } catch {
      toast.error(
        "Couldn't reach the server. Please try again in a moment, or email me directly.",
        { id: toastId }
      );
    } finally {
      setSending(false);
    }
  };

  const details = [
    { icon: "ri-mail-line", label: "Email", value: "surendra203niet@gmail.com", href: "mailto:surendra203niet@gmail.com" },
    { icon: "ri-map-pin-line", label: "Location", value: "Noida, India" },
  ];

  return (
    <section id="contact" className="section">
      <SectionTitle
        index="04"
        title="Get in Touch"
        subtitle="Have a project, a role or just a question? My inbox is always open."
      />

      <div className="grid lg:grid-cols-5 gap-6 lg:gap-10">
        <div className="reveal lg:col-span-2 glass-card p-6 sm:p-8 flex flex-col gap-6">
          <img
            src="./assets/images/contact.svg"
            alt="Contact Illustration"
            className="hidden sm:block w-full max-w-xs mx-auto h-auto"
          />
          <div className="space-y-4">
            {details.map(({ icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-cyenH/10 border border-cyenH/20 grid place-items-center text-cyenH text-xl">
                  <i className={icon}></i>
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-zinc-500">{label}</p>
                  {href ? (
                    <a href={href} className="break-all hover:text-cyenH transition-colors">{value}</a>
                  ) : (
                    <p>{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            {socials.map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 grid place-items-center rounded-full border border-white/10 text-xl text-zinc-300 hover:text-ink hover:bg-cyenH hover:border-cyenH hover:-translate-y-1 transition"
              >
                <i className={icon}></i>
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="reveal lg:col-span-3 glass-card p-6 sm:p-8 grid sm:grid-cols-2 grid-cols-1 gap-5 content-start lg:content-stretch lg:grid-rows-[auto_1fr_auto] font-[SplineSans]"
        >
          <div className="input-div">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              required
              onChange={handleChange}
            />
          </div>
          <div className="input-div">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="input-div sm:col-span-2 lg:h-full">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me about your project or idea..."
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="lg:flex-1 min-h-[150px] resize-none"
            ></textarea>
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={sending}
              className="btn-primary w-full sm:w-auto uppercase disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {sending ? (
                <>
                  Sending <i className="ri-loader-4-line animate-spin"></i>
                </>
              ) : (
                <>
                  Send message <i className="ri-send-plane-2-line"></i>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
