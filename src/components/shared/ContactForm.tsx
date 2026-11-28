"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface ContactFormProps {
  buttonText?: string;
  onSuccessCallback?: () => void;
  idPrefix?: string;
  source?: string;
  compact?: boolean;
  theme?: "dark" | "light";
}

const ELEVATOR_TYPES = [
  "Residential Lift",
  "Commercial Lift",
  "Industrial / Hydraulic",
  "Maintenance & AMC",
];

const FLOOR_OPTIONS = [
  "2 Floors",
  "3 Floors",
  "4–5 Floors",
  "6+ Floors",
];

export function ContactForm({
  buttonText = "SUBMIT INQUIRY",
  onSuccessCallback,
  idPrefix = "contact",
  source = "Consultation Form",
  compact = false,
  theme = "dark",
}: ContactFormProps) {
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("Residential Lift");
  const [selectedFloors, setSelectedFloors] = useState<string>("3 Floors");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const firstName = formData.get("firstName")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const honeypot = formData.get("_gotcha")?.toString().trim();

    if (!firstName || !email) {
      setFormStatus("error");
      setErrorMessage("Please provide your name and email address.");
      return;
    }

    setFormStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName: formData.get("lastName")?.toString().trim() || "",
          email,
          phone: formData.get("phone")?.toString().trim() || "",
          details: formData.get("details")?.toString().trim() || "",
          category: selectedType,
          floors: selectedFloors,
          source,
          honeypot: honeypot || "",
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(data?.error || "Unable to send inquiry. Please try again.");
      }

      setFormStatus("success");
      formElement.reset();

      if (onSuccessCallback) {
        onSuccessCallback();
      }

      setTimeout(() => {
        setFormStatus("idle");
      }, 6000);
    } catch (error: unknown) {
      console.error("Form submission failed:", error);
      setFormStatus("error");
      const message = error instanceof Error ? error.message : "An unexpected error occurred. Please try again.";
      setErrorMessage(message);
    }
  };

  return (
    <form className="space-y-4 sm:space-y-5 w-full" onSubmit={handleSubmit} noValidate>
      {/* Bot spam honeypot field */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      
      {formStatus === "error" && (
        <div className="border border-red-500/50 bg-red-500/10 p-3 text-red-400 text-xs font-medium rounded-none">
          {errorMessage}
        </div>
      )}
      
      {formStatus === "success" && (
        <div className="border border-[#C5A880]/50 bg-[#C5A880]/10 text-white p-4 text-xs font-medium rounded-none">
          Thank you. Your message has been received by our engineering team in Noida. We will contact you shortly.
        </div>
      )}

      {/* Row 1: First Name & Last Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label 
            htmlFor={`${idPrefix}-firstName`} 
            className="block text-xs font-semibold text-white/70 mb-1"
          >
            First Name *
          </label>
          <input 
            type="text" 
            id={`${idPrefix}-firstName`}
            name="firstName" 
            required 
            placeholder="Rahul" 
            className="w-full bg-[#111111] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/30 rounded-none focus:outline-none focus:border-[#C5A880] transition-colors"
          />
        </div>

        <div>
          <label 
            htmlFor={`${idPrefix}-lastName`} 
            className="block text-xs font-semibold text-white/70 mb-1"
          >
            Last Name
          </label>
          <input 
            type="text" 
            id={`${idPrefix}-lastName`}
            name="lastName" 
            placeholder="Verma" 
            className="w-full bg-[#111111] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/30 rounded-none focus:outline-none focus:border-[#C5A880] transition-colors"
          />
        </div>
      </div>

      {/* Row 2: Email & Phone Number */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label 
            htmlFor={`${idPrefix}-email`} 
            className="block text-xs font-semibold text-white/70 mb-1"
          >
            Email Address *
          </label>
          <input 
            type="email" 
            id={`${idPrefix}-email`}
            name="email" 
            required 
            placeholder="rahul@example.com" 
            className="w-full bg-[#111111] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/30 rounded-none focus:outline-none focus:border-[#C5A880] transition-colors"
          />
        </div>

        <div>
          <label 
            htmlFor={`${idPrefix}-phone`} 
            className="block text-xs font-semibold text-white/70 mb-1"
          >
            Phone Number
          </label>
          <input 
            type="tel" 
            id={`${idPrefix}-phone`}
            name="phone" 
            placeholder="+91 98765 43210" 
            className="w-full bg-[#111111] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/30 rounded-none focus:outline-none focus:border-[#C5A880] transition-colors"
          />
        </div>
      </div>

      {/* Row 3: Elevator Type Selector */}
      <div>
        <span className="block text-xs font-semibold text-white/70 mb-2">
          Elevator Type
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ELEVATOR_TYPES.map((type) => {
            const isSelected = selectedType === type;
            return (
              <button
                type="button"
                key={type}
                onClick={() => setSelectedType(type)}
                className={`py-2 px-2.5 text-[11px] font-semibold text-center rounded-none transition-all flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? "bg-[#C5A880] text-black font-bold"
                    : "bg-[#111111] border border-white/10 text-white/70 hover:border-white/30"
                }`}
              >
                {isSelected && <Check size={12} className="stroke-[3]" />}
                <span className="truncate">{type}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Number of Floors Selector */}
      <div>
        <span className="block text-xs font-semibold text-white/70 mb-2">
          Number of Floors
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {FLOOR_OPTIONS.map((floor) => {
            const isSelected = selectedFloors === floor;
            return (
              <button
                type="button"
                key={floor}
                onClick={() => setSelectedFloors(floor)}
                className={`py-2 px-2.5 text-[11px] font-semibold text-center rounded-none transition-all ${
                  isSelected
                    ? "border border-[#C5A880] text-[#C5A880] bg-[#C5A880]/10 font-bold"
                    : "bg-[#111111] border border-white/10 text-white/70 hover:border-white/30"
                }`}
              >
                {floor}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 5: Project Requirements */}
      <div>
        <label 
          htmlFor={`${idPrefix}-details`} 
          className="block text-xs font-semibold text-white/70 mb-1"
        >
          Project Requirements &amp; References (Optional)
        </label>
        <textarea 
          id={`${idPrefix}-details`}
          name="details" 
          rows={3} 
          placeholder="e.g., Villa in Noida, 3 floors, open shaft..." 
          className="w-full bg-[#111111] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/30 rounded-none focus:outline-none focus:border-[#C5A880] transition-colors resize-none"
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button 
          type="submit" 
          disabled={formStatus === "loading"}
          className="w-full sm:w-auto px-8 py-3.5 bg-[#C5A880] hover:bg-[#DFCAAE] text-black text-xs font-bold tracking-widest uppercase transition-colors rounded-none disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <span>{formStatus === "loading" ? "SUBMITTING..." : buttonText}</span>
          <span>&rarr;</span>
        </button>
      </div>
    </form>
  );
}
