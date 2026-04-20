import AppStoreButtons from "./AppStoreButtons";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-[#FF6B2C] text-sm font-semibold px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#FF6B2C] animate-pulse" />
            Now accepting new members
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-gray-900">
            Get Paid
            <br />
            <span className="text-[#FF6B2C]">To Dine Out</span>
          </h1>

          <p className="text-xl text-gray-500 leading-relaxed max-w-md">
            Uncover local gems, complete quick quizzes, and earn real cash
            rewards — deposited straight to your Venmo within 2 days.
          </p>

          <AppStoreButtons />
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 sm:w-80">
            <div className="absolute -inset-4 bg-gradient-to-br from-orange-100 to-orange-50 rounded-[2.5rem] blur-2xl opacity-70" />
            <div className="relative bg-gradient-to-br from-[#FF6B2C] to-[#ff9a5c] rounded-[2rem] p-8 shadow-2xl text-white text-center space-y-6">
              <div className="text-6xl">🍜</div>
              <div>
                <p className="text-sm font-medium opacity-80">Your reward</p>
                <p className="text-4xl font-black mt-1">$15.00</p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-3 text-sm">
                Receipt verified ✓ Venmo incoming!
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {["🍕", "🍣", "🌮"].map((emoji, i) => (
                  <div key={i} className="bg-white/15 rounded-lg py-2">
                    {emoji}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
