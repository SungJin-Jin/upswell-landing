const testimonials = [
  {
    name: "Sarah K.",
    role: "Food Enthusiast",
    avatar: "🧑‍🍳",
    quote:
      "I've earned over $200 in the past two months just by trying new restaurants near me. The quizzes take like 90 seconds and the Venmo hits fast. Honestly one of the best apps I've downloaded.",
    earned: "$200+",
  },
  {
    name: "Jay P.",
    role: "Papa Noodle — Owner",
    avatar: "👨‍💼",
    quote:
      "Upswell brought in a wave of first-time customers who actually engaged with our menu before walking in. It's the most cost-effective marketing we've tried for our restaurant.",
    earned: "50+ new customers",
  },
  {
    name: "Michael T.",
    role: "Industry Professional",
    avatar: "👔",
    quote:
      "I eat out for work multiple times a week. Upswell turned that routine into real cash back. The receipt upload is seamless and the payouts are always on time.",
    earned: "$400+ earned",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#FF6B2C] font-semibold text-sm uppercase tracking-widest">
            What People Say
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900">
            Loved by diners &amp; restaurants
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, avatar, quote, earned }) => (
            <div
              key={name}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 flex flex-col gap-6"
            >
              <p className="text-gray-700 leading-relaxed text-[15px]">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-xl">
                    {avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {name}
                    </p>
                    <p className="text-gray-400 text-xs">{role}</p>
                  </div>
                </div>
                <span className="text-[#FF6B2C] font-bold text-sm">
                  {earned}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
