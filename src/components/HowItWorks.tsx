const steps = [
  {
    emoji: "📋",
    step: "01",
    title: "Complete a Quiz",
    description:
      "Browse partner restaurants and complete a short quiz about their menu. Takes less than 2 minutes and earns you a dining voucher.",
  },
  {
    emoji: "🍽️",
    step: "02",
    title: "Dine & Enjoy",
    description:
      "Visit the restaurant and enjoy your meal. Use your voucher for a discount on your first visit.",
  },
  {
    emoji: "💸",
    step: "03",
    title: "Upload & Get Paid",
    description:
      "Snap a photo of your receipt and upload it in the app. Cash is sent to your Venmo within 2 business days.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-24 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#FF6B2C] font-semibold text-sm uppercase tracking-widest">
            How It Works
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900">
            Three steps to earn
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Start earning cash rewards for doing what you already love — eating
            great food.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8">
          {steps.map(({ emoji, step, title, description }) => (
            <div
              key={step}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{emoji}</div>
              <p className="text-[#FF6B2C] font-black text-sm mb-2">
                Step {step}
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
