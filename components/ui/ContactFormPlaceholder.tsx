"use client";

import { useState } from "react";

interface ContactFormPlaceholderProps {
  topicOptions?: string[];
}

const defaultTopics = [
  "Programs (field trips, summer camps, professional development, or pre-apprentice)",
  "Partnerships",
  "Interested Parent",
  "Other (please leave more information in the box below)",
];

export default function ContactFormPlaceholder({
  topicOptions = defaultTopics,
}: ContactFormPlaceholderProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name <span className="text-accent">*</span>
          </label>
          <input
            type="text"
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name <span className="text-accent">*</span>
          </label>
          <input
            type="text"
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email <span className="text-accent">*</span>
        </label>
        <input
          type="email"
          required
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          What are you requesting information about?{" "}
          <span className="text-accent">*</span>
        </label>
        <select
          required
          defaultValue=""
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light transition-colors"
        >
          <option value="" disabled>
            — Select Choice —
          </option>
          {topicOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          How did you hear about the Austin STEM Center?{" "}
          <span className="text-accent">*</span>
        </label>
        <input
          type="text"
          required
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Comment or Message
        </label>
        <textarea
          rows={4}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light transition-colors resize-none"
        />
      </div>

      {submitted ? (
        <div className="rounded-xl bg-green-50 border border-green-200 p-4 text-sm text-green-700">
          Thank you! Form submission is not yet active — this is a placeholder.
          Please contact us at social@austinstemcenter.org.
        </div>
      ) : (
        <button
          type="submit"
          className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-secondary to-accent hover:brightness-110 shadow-lg transition-all duration-300 cursor-pointer text-sm md:text-base"
        >
          Submit
        </button>
      )}
    </form>
  );
}
