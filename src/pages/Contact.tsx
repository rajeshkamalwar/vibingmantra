import React, { useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { buildMailto } from "../lib/storefront";
import { Mail, Sparkles, Send } from "lucide-react";

export const Contact: React.FC = () => {
  // Local state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "General Inquiry",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      const body = [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone || "Not provided"}`,
        `Inquiry: ${formData.inquiryType}`,
        "",
        formData.message
      ].join("\n");
      window.location.href = buildMailto(
        "care@vibingmantra.com",
        `Website inquiry: ${formData.inquiryType}`,
        body
      );
    }
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-16 text-left">
        
        {/* Header Block */}
        <div className="max-w-2xl mb-16 flex flex-col gap-2">
          <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
            Connect with Vibing Mantra
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium">
            Align with our circle
          </h1>
          <p className="font-body text-base text-cacao/65 leading-relaxed">
            Have questions about customized ritual boxes, corporate wellness gifting, storefront collaborations, or order dispatch details? Our team is here to support you.
          </p>
        </div>

        {/* Form and Contact Details Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* Left: Contact Info details (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            <div className="rounded-[2.5rem] bg-gradient-to-br from-moon via-sand/50 to-lotus/10 p-8 border border-border/40 shadow-sm flex flex-col gap-6">
              
              <div className="flex flex-col gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-rose-gold">
                  Direct Sanctuary Channels
                </span>
                <h3 className="font-heading text-2xl font-bold text-cacao">Contact Information</h3>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full text-rose-gold border border-border/30 shadow-sm flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-cacao/40 block">Email Inquiry</span>
                  <a href="mailto:care@vibingmantra.com" className="text-sm font-semibold text-cacao hover:text-rose-gold transition-colors">
                    care@vibingmantra.com
                  </a>
                </div>
              </div>

            </div>

            {/* Special inquiries blocks */}
            <div className="flex flex-col gap-4 text-xs text-cacao/70 leading-relaxed font-body">
              <div className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm">
                <span className="font-bold text-cacao block mb-1">🌿 Storefront Collaborations:</span>
                We partner with boutique spas, organic food markets, luxury home decor galleries, and design studios. Ask about wholesale catalog pricing.
              </div>

              <div className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm">
                <span className="font-bold text-cacao block mb-1">🎁 Corporate & Bulk Gifting:</span>
                Personalize tags, foil logos, and select specific candles or crystals to fit your company retreat themes. Minimum order values apply.
              </div>
            </div>

          </div>

          {/* Right: Contact Form (7 Columns) */}
          <div className="lg:col-span-7 bg-white rounded-[2.5rem] border border-border/60 p-8 md:p-10 shadow-sm">
            
            <div className="flex items-center gap-2 mb-8 text-rose-gold animate-pulse">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase font-bold tracking-widest">Ritual Inquiry Desk</span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-widest text-cacao/50 pl-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-full bg-ivory border border-border px-5 py-3.5 text-xs text-cacao focus:outline-none focus:border-rose-gold shadow-inner"
                    placeholder="Enter full name"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-widest text-cacao/50 pl-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-full bg-ivory border border-border px-5 py-3.5 text-xs text-cacao focus:outline-none focus:border-rose-gold shadow-inner"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-[10px] uppercase font-bold tracking-widest text-cacao/50 pl-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-full bg-ivory border border-border px-5 py-3.5 text-xs text-cacao focus:outline-none focus:border-rose-gold shadow-inner"
                    placeholder="Enter mobile number"
                  />
                </div>

                {/* Inquiry Type Dropdown */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="inquiryType" className="text-[10px] uppercase font-bold tracking-widest text-cacao/50 pl-1">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full rounded-full bg-ivory border border-border px-5 py-3.5 text-xs text-cacao focus:outline-none focus:border-rose-gold shadow-inner cursor-pointer"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Bulk Gifting Inquiry">Bulk Gifting Inquiry</option>
                    <option value="Corporate Gifting Inquiry">Corporate Gifting Inquiry</option>
                    <option value="Store Collaboration Inquiry">Store Collaboration Inquiry</option>
                    <option value="Collaboration Inquiry">Collaboration Inquiry</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[10px] uppercase font-bold tracking-widest text-cacao/50 pl-1">
                  Your Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-[1.5rem] bg-ivory border border-border px-5 py-4 text-xs text-cacao focus:outline-none focus:border-rose-gold shadow-inner resize-none"
                  placeholder="How can we support your ritual space?"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-cacao text-ivory py-4 font-semibold hover:bg-clay hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-md text-sm mt-2 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Open Email Draft
              </button>
              <p className="text-xs text-cacao/50">
                Your email app will open with the details above. Review and send the draft to complete your inquiry.
              </p>

            </form>

          </div>

        </div>

      </div>
    </PageTransition>
  );
};
