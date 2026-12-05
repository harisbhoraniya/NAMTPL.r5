"use client";
import { useState } from "react";
import {
  RiPhoneLine,
  RiMailLine,
  RiGlobalLine,
  RiMapPinLine,
  RiArrowRightLine,
  RiSendPlaneLine,
  RiLoader4Line,
  RiErrorWarningLine,
} from "react-icons/ri";

const contactInfo = [
  {
    icon: <RiMapPinLine size={18} />,
    label: "Address",
    value: "104, 1st Floor, C Wing, Marathon Futurex, N M Joshi Marg, Lower Parel (E), Mumbai - 400013, Maharashtra, India.",
    href: "https://maps.app.goo.gl/Gqyn1kDVDPgzPoP59",
  },
  { icon: <RiPhoneLine size={18} />, label: "Phone", value: "+91 22-68380200 (100 lines)", href: "tel:+91 22-68380200" },
  { icon: <RiMailLine size={18} />, label: "Email", value: "enquirymatl@ngandhi.com", href: "mailto:enquirymatl@ngandhi.com" },
  { icon: <RiGlobalLine size={18} />, label: "Website", value: "www.namtpl.in", href: "https://www.namtpl.in" },
];

const countryCodes = [
  { country: "India", code: "+91" },
  { country: "Afghanistan", code: "+93" },
  { country: "Albania", code: "+355" },
  { country: "Algeria", code: "+213" },
  { country: "Andorra", code: "+376" },
  { country: "Angola", code: "+244" },
  { country: "Antigua and Barbuda", code: "+1-268" },
  { country: "Argentina", code: "+54" },
  { country: "Armenia", code: "+374" },
  { country: "Australia", code: "+61" },
  { country: "Austria", code: "+43" },
  { country: "Azerbaijan", code: "+994" },
  { country: "Bahamas", code: "+1-242" },
  { country: "Bahrain", code: "+973" },
  { country: "Bangladesh", code: "+880" },
  { country: "Barbados", code: "+1-246" },
  { country: "Belarus", code: "+375" },
  { country: "Belgium", code: "+32" },
  { country: "Belize", code: "+501" },
  { country: "Benin", code: "+229" },
  { country: "Bhutan", code: "+975" },
  { country: "Bolivia", code: "+591" },
  { country: "Bosnia and Herzegovina", code: "+387" },
  { country: "Botswana", code: "+267" },
  { country: "Brazil", code: "+55" },
  { country: "Brunei", code: "+673" },
  { country: "Bulgaria", code: "+359" },
  { country: "Burkina Faso", code: "+226" },
  { country: "Burundi", code: "+257" },
  { country: "Cabo Verde", code: "+238" },
  { country: "Cambodia", code: "+855" },
  { country: "Cameroon", code: "+237" },
  { country: "Canada", code: "+1" },
  { country: "Central African Republic", code: "+236" },
  { country: "Chad", code: "+235" },
  { country: "Chile", code: "+56" },
  { country: "China", code: "+86" },
  { country: "Colombia", code: "+57" },
  { country: "Comoros", code: "+269" },
  { country: "Congo (DRC)", code: "+243" },
  { country: "Congo (Republic)", code: "+242" },
  { country: "Costa Rica", code: "+506" },
  { country: "Croatia", code: "+385" },
  { country: "Cuba", code: "+53" },
  { country: "Cyprus", code: "+357" },
  { country: "Czech Republic", code: "+420" },
  { country: "Denmark", code: "+45" },
  { country: "Djibouti", code: "+253" },
  { country: "Dominica", code: "+1-767" },
  { country: "Dominican Republic", code: "+1-809" },
  { country: "East Timor", code: "+670" },
  { country: "Ecuador", code: "+593" },
  { country: "Egypt", code: "+20" },
  { country: "El Salvador", code: "+503" },
  { country: "Equatorial Guinea", code: "+240" },
  { country: "Eritrea", code: "+291" },
  { country: "Estonia", code: "+372" },
  { country: "Eswatini", code: "+268" },
  { country: "Ethiopia", code: "+251" },
  { country: "Fiji", code: "+679" },
  { country: "Finland", code: "+358" },
  { country: "France", code: "+33" },
  { country: "Gabon", code: "+241" },
  { country: "Gambia", code: "+220" },
  { country: "Georgia", code: "+995" },
  { country: "Germany", code: "+49" },
  { country: "Ghana", code: "+233" },
  { country: "Greece", code: "+30" },
  { country: "Grenada", code: "+1-473" },
  { country: "Guatemala", code: "+502" },
  { country: "Guinea", code: "+224" },
  { country: "Guinea-Bissau", code: "+245" },
  { country: "Guyana", code: "+592" },
  { country: "Haiti", code: "+509" },
  { country: "Honduras", code: "+504" },
  { country: "Hong Kong", code: "+852" },
  { country: "Hungary", code: "+36" },
  { country: "Iceland", code: "+354" },
  { country: "Indonesia", code: "+62" },
  { country: "Iran", code: "+98" },
  { country: "Iraq", code: "+964" },
  { country: "Ireland", code: "+353" },
  { country: "Israel", code: "+972" },
  { country: "Italy", code: "+39" },
  { country: "Ivory Coast", code: "+225" },
  { country: "Jamaica", code: "+1-876" },
  { country: "Japan", code: "+81" },
  { country: "Jordan", code: "+962" },
  { country: "Kazakhstan", code: "+7" },
  { country: "Kenya", code: "+254" },
  { country: "Kiribati", code: "+686" },
  { country: "Kosovo", code: "+383" },
  { country: "Kuwait", code: "+965" },
  { country: "Kyrgyzstan", code: "+996" },
  { country: "Laos", code: "+856" },
  { country: "Latvia", code: "+371" },
  { country: "Lebanon", code: "+961" },
  { country: "Lesotho", code: "+266" },
  { country: "Liberia", code: "+231" },
  { country: "Libya", code: "+218" },
  { country: "Liechtenstein", code: "+423" },
  { country: "Lithuania", code: "+370" },
  { country: "Luxembourg", code: "+352" },
  { country: "Madagascar", code: "+261" },
  { country: "Malawi", code: "+265" },
  { country: "Malaysia", code: "+60" },
  { country: "Maldives", code: "+960" },
  { country: "Mali", code: "+223" },
  { country: "Malta", code: "+356" },
  { country: "Marshall Islands", code: "+692" },
  { country: "Mauritania", code: "+222" },
  { country: "Mauritius", code: "+230" },
  { country: "Mexico", code: "+52" },
  { country: "Micronesia", code: "+691" },
  { country: "Moldova", code: "+373" },
  { country: "Monaco", code: "+377" },
  { country: "Mongolia", code: "+976" },
  { country: "Montenegro", code: "+382" },
  { country: "Morocco", code: "+212" },
  { country: "Mozambique", code: "+258" },
  { country: "Myanmar", code: "+95" },
  { country: "Namibia", code: "+264" },
  { country: "Nauru", code: "+674" },
  { country: "Nepal", code: "+977" },
  { country: "Netherlands", code: "+31" },
  { country: "New Zealand", code: "+64" },
  { country: "Nicaragua", code: "+505" },
  { country: "Niger", code: "+227" },
  { country: "Nigeria", code: "+234" },
  { country: "North Korea", code: "+850" },
  { country: "North Macedonia", code: "+389" },
  { country: "Norway", code: "+47" },
  { country: "Oman", code: "+968" },
  { country: "Pakistan", code: "+92" },
  { country: "Palau", code: "+680" },
  { country: "Palestine", code: "+970" },
  { country: "Panama", code: "+507" },
  { country: "Papua New Guinea", code: "+675" },
  { country: "Paraguay", code: "+595" },
  { country: "Peru", code: "+51" },
  { country: "Philippines", code: "+63" },
  { country: "Poland", code: "+48" },
  { country: "Portugal", code: "+351" },
  { country: "Qatar", code: "+974" },
  { country: "Romania", code: "+40" },
  { country: "Russia", code: "+7" },
  { country: "Rwanda", code: "+250" },
  { country: "Saint Kitts and Nevis", code: "+1-869" },
  { country: "Saint Lucia", code: "+1-758" },
  { country: "Saint Vincent and the Grenadines", code: "+1-784" },
  { country: "Samoa", code: "+685" },
  { country: "San Marino", code: "+378" },
  { country: "Sao Tome and Principe", code: "+239" },
  { country: "Saudi Arabia", code: "+966" },
  { country: "Senegal", code: "+221" },
  { country: "Serbia", code: "+381" },
  { country: "Seychelles", code: "+248" },
  { country: "Sierra Leone", code: "+232" },
  { country: "Singapore", code: "+65" },
  { country: "Slovakia", code: "+421" },
  { country: "Slovenia", code: "+386" },
  { country: "Solomon Islands", code: "+677" },
  { country: "Somalia", code: "+252" },
  { country: "South Africa", code: "+27" },
  { country: "South Korea", code: "+82" },
  { country: "South Sudan", code: "+211" },
  { country: "Spain", code: "+34" },
  { country: "Sri Lanka", code: "+94" },
  { country: "Sudan", code: "+249" },
  { country: "Suriname", code: "+597" },
  { country: "Sweden", code: "+46" },
  { country: "Switzerland", code: "+41" },
  { country: "Syria", code: "+963" },
  { country: "Taiwan", code: "+886" },
  { country: "Tajikistan", code: "+992" },
  { country: "Tanzania", code: "+255" },
  { country: "Thailand", code: "+66" },
  { country: "Togo", code: "+228" },
  { country: "Tonga", code: "+676" },
  { country: "Trinidad and Tobago", code: "+1-868" },
  { country: "Tunisia", code: "+216" },
  { country: "Turkey", code: "+90" },
  { country: "Turkmenistan", code: "+993" },
  { country: "Tuvalu", code: "+688" },
  { country: "UAE", code: "+971" },
  { country: "Uganda", code: "+256" },
  { country: "Ukraine", code: "+380" },
  { country: "United Kingdom", code: "+44" },
  { country: "United States", code: "+1" },
  { country: "Uruguay", code: "+598" },
  { country: "Uzbekistan", code: "+998" },
  { country: "Vanuatu", code: "+678" },
  { country: "Vatican City", code: "+379" },
  { country: "Venezuela", code: "+58" },
  { country: "Vietnam", code: "+84" },
  { country: "Yemen", code: "+967" },
  { country: "Zambia", code: "+260" },
  { country: "Zimbabwe", code: "+263" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: "",
    category: "",
    subcategory: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "category") {
      setForm((prev) => ({
        ...prev,
        category: value,
        subcategory: value === "Ceramic Grinding Media" ? prev.subcategory : "",
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey.trim() === "" || accessKey === "your_access_key_here") {
      setErrorMessage(
        "Form submission service is not configured. Please contact us directly at enquirymatl@ngandhi.com or call +91-22-68380200."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey.trim(),
          subject: `New Inquiry from ${form.name} (${form.company || "Individual"}) - N Gandhi Website`,
          from_name: "N Gandhi Advanced Materials Website",
          name: form.name,
          email: form.email,
          phone: form.phone ? `${form.countryCode} ${form.phone}` : "Not provided",
          company: form.company || "Not provided",
          product:
            form.category === "Ceramic Grinding Media" && form.subcategory
              ? `${form.category} (${form.subcategory})`
              : form.category || "General Inquiry",
          message: form.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSent(true);
        setForm({
          name: "",
          company: "",
          email: "",
          countryCode: "+91",
          phone: "",
          message: "",
          category: "",
          subcategory: "",
        });
      } else {
        setErrorMessage(
          result.message || "There was a problem sending your message. Please try again or reach us via email."
        );
      }
    } catch {
      setErrorMessage("Network error occurred. Please check your internet connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSent(false);
    setErrorMessage(null);
  };

  return (
    <>
      <section className="bg-white pt-16 pb-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[12px] font-semibold uppercase tracking-widest text-[#86868b] mb-4">Contact</p>
          <h1 className="text-[52px] font-semibold tracking-[-0.04em] text-[#1d1d1f] leading-[1.05] max-w-2xl">
            Let&apos;s work together.
          </h1>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h2 className="text-[22px] font-semibold text-[#1d1d1f] mb-6">Get in touch.</h2>
            <ul className="space-y-5">
              {contactInfo.map((c) => (
                <li key={c.label} className="flex items-start gap-3">
                  <span className="text-[#004428] mt-0.5 shrink-0">{c.icon}</span>
                  <div>
                    <p className="text-[11px] text-[#86868b] uppercase tracking-wider mb-0.5">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="text-[15px] text-[#1d1d1f] hover:text-[#8c2442] transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-[15px] text-[#1d1d1f]">{c.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-[#e8e8ed] p-8">
              {sent ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 rounded-full bg-[#004428]/10 flex items-center justify-center mx-auto mb-4">
                    <RiSendPlaneLine className="text-[#004428]" size={22} />
                  </div>
                  <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-2">Message sent successfully!</h3>
                  <p className="text-[15px] text-[#6e6e73] mb-6 max-w-md mx-auto">
                    Your inquiry has been sent to{" "}
                    <span className="font-semibold text-[#1d1d1f]">enquirymatl@ngandhi.com</span>. We will get back to you within 1–2 business days.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-[13px] font-semibold rounded-full transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[18px] font-semibold text-[#1d1d1f]">Send a message</h3>
                    <span className="text-[12px] text-[#86868b]">* Required fields</span>
                  </div>

                  {errorMessage && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13px] flex items-start gap-2.5">
                      <RiErrorWarningLine className="shrink-0 mt-0.5" size={18} />
                      <p className="leading-relaxed">{errorMessage}</p>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-1.5">
                        Name *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 text-[14px] bg-[#f5f5f7] rounded-xl border border-[#e8e8ed] focus:outline-none focus:border-[#004428] text-[#1d1d1f] placeholder-[#86868b] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-1.5">
                        Company
                      </label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className="w-full px-4 py-2.5 text-[14px] bg-[#f5f5f7] rounded-xl border border-[#e8e8ed] focus:outline-none focus:border-[#004428] text-[#1d1d1f] placeholder-[#86868b] transition-colors"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-1.5">
                        Email *
                      </label>
                      <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        type="email"
                        required
                        placeholder="your@email.com"
                        suppressHydrationWarning
                        className="w-full px-4 py-2.5 text-[14px] bg-[#f5f5f7] rounded-xl border border-[#e8e8ed] focus:outline-none focus:border-[#004428] text-[#1d1d1f] placeholder-[#86868b] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-1.5">
                        Phone
                      </label>
                      <div className="flex items-center bg-[#f5f5f7] rounded-xl border border-[#e8e8ed] focus-within:border-[#004428] transition-colors overflow-hidden">
                        <div className="relative flex items-center border-r border-[#e8e8ed] shrink-0">
                          <span className="pl-3.5 pr-6 py-2.5 text-[14px] font-medium text-[#1d1d1f] select-none">
                            {form.countryCode}
                          </span>
                          <svg
                            className="w-3.5 h-3.5 text-[#86868b] absolute right-2 pointer-events-none"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                          <select
                            name="countryCode"
                            value={form.countryCode}
                            onChange={handleChange}
                            aria-label="Country code"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          >
                            {countryCodes.map((c) => (
                              <option key={c.country} value={c.code}>
                                {c.country} ({c.code})
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="00000 00000"
                          className="w-full px-3.5 py-2.5 text-[14px] bg-transparent focus:outline-none text-[#1d1d1f] placeholder-[#86868b]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className={`grid gap-4 ${form.category === "Ceramic Grinding Media" ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                    <div>
                      <label className="block text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-1.5">
                        Product Category *
                      </label>
                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 text-[14px] bg-[#f5f5f7] rounded-xl border border-[#e8e8ed] focus:outline-none focus:border-[#004428] text-[#1d1d1f] transition-colors"
                      >
                        <option value="">Select a product category</option>
                        <option value="Ceramic Grinding Media">Ceramic Grinding Media</option>
                        <option value="Ceramic Parts">Ceramic Parts</option>
                        <option value="Injection Molding Ceramic Parts">Injection Molding Ceramic Parts</option>
                      </select>
                    </div>

                    {form.category === "Ceramic Grinding Media" && (
                      <div>
                        <label className="block text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-1.5">
                          Subcategory *
                        </label>
                        <select
                          name="subcategory"
                          value={form.subcategory}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2.5 text-[14px] bg-[#f5f5f7] rounded-xl border border-[#e8e8ed] focus:outline-none focus:border-[#004428] text-[#1d1d1f] transition-colors"
                        >
                          <option value="">Select a subcategory</option>
                          <option value="Zirconia Beads">Zirconia Beads</option>
                          <option value="Silicon Nitride Beads">Silicon Nitride Beads</option>
                          <option value="Alumina Ceramic Beads">Alumina Ceramic Beads</option>
                        </select>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Describe your requirements..."
                      className="w-full px-4 py-2.5 text-[14px] bg-[#f5f5f7] rounded-xl border border-[#e8e8ed] focus:outline-none focus:border-[#004428] text-[#1d1d1f] placeholder-[#86868b] resize-none transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#1d1d1f] disabled:bg-[#86868b] text-white text-[14px] font-semibold rounded-full hover:bg-[#8c2442] disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <RiLoader4Line className="animate-spin" size={17} /> Sending Inquiry...
                      </>
                    ) : (
                      <>
                        Send Message <RiArrowRightLine size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
