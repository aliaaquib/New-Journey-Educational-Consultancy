import { Mail, Phone, User, Send } from "lucide-react";

export default function ContactUs() {

  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", "2738e7c3-8bc9-46d4-acac-071c74d03fa6");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        alert("Thank you! We will contact you shortly.");
        event.target.reset();
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Submission failed. Please try again.");
    }
  };

  return (
    <section className="mt-40 px-4 flex flex-col items-center">
      <div className="text-center max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
          Start Your MBBS Journey Today
        </h2>
        <p className="mt-4 text-gray-600">
          Have questions about MBBS in Kyrgyzstan? Our team is here to guide you with clarity and complete support.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-12 w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-sm p-8 space-y-6"
      >
        <div>
          <label className="text-sm font-medium text-gray-700">
            Full Name
          </label>
          <div className="flex items-center gap-3 mt-2 border border-gray-300 rounded-lg px-3">
            <User className="size-4 text-gray-500" />
            <input
              type="text"
              name="name"
              required
              className="w-full py-3 text-sm outline-none"
              placeholder="Enter your full name"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Email Address
          </label>
          <div className="flex items-center gap-3 mt-2 border border-gray-300 rounded-lg px-3">
            <Mail className="size-4 text-gray-500" />
            <input
              type="email"
              name="email"
              required
              className="w-full py-3 text-sm outline-none"
              placeholder="Enter your email"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <div className="flex items-center gap-3 mt-2 border border-gray-300 rounded-lg px-3">
            <Phone className="size-4 text-gray-500" />
            <input
              type="text"
              name="phone"
              required
              className="w-full py-3 text-sm outline-none"
              placeholder="Enter your contact number"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Your Query
          </label>
          <textarea
            name="message"
            rows="5"
            required
            className="w-full mt-2 border border-gray-300 rounded-lg p-3 text-sm outline-none"
            placeholder="Tell us about your academic background and your questions about MBBS in Kyrgyzstan..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-full transition"
        >
          Submit Inquiry
          <Send className="size-4" />
        </button>
      </form>
    </section>
  );
}
