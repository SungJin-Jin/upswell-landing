import AppStoreButtons from "./AppStoreButtons";

export default function DownloadCTA() {
  return (
    <section
      id="download"
      className="py-24 px-4 sm:px-6 bg-gradient-to-br from-[#FF6B2C] to-[#ff9a5c]"
    >
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <div className="text-6xl">🎉</div>
        <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
          Start earning today.
          <br />
          It&apos;s completely free.
        </h2>
        <p className="text-white/80 text-lg">
          Join thousands of food lovers who are discovering hidden gems and
          getting paid for it. Download Upswell Play now.
        </p>
        <div className="flex justify-center">
          <AppStoreButtons />
        </div>
        <p className="text-white/60 text-sm">
          Available on iOS &amp; Android · Free to download
        </p>
      </div>
    </section>
  );
}
