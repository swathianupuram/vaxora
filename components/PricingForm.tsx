export default function PricingForm({
  nameLabel,
  orgLabel,
}: {
  nameLabel: string;
  orgLabel: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
        Simple monthly plans.
        <br />
        No lock-in.
      </h2>
      <p className="text-slate-600">Keep your number. We&apos;ll set it up for you.</p>

      <form className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
          {nameLabel}
          <input
            type="text"
            className="rounded-xl border border-ink/10 bg-white px-4 py-3 text-ink outline-none focus:border-[#1446e8]"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
          {orgLabel}
          <input
            type="text"
            className="rounded-xl border border-ink/10 bg-white px-4 py-3 text-ink outline-none focus:border-[#1446e8]"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
          Mobile
          <input
            type="tel"
            placeholder="04xx xxx xxx"
            className="rounded-xl border border-ink/10 bg-white px-4 py-3 text-ink placeholder:text-[#757575] outline-none focus:border-[#1446e8]"
          />
        </label>
        <button
          type="submit"
          className="mt-2 rounded-full bg-[#1446e8] px-6 py-3.5 font-semibold text-white hover:bg-[#0f36c0]"
        >
          Get pricing and a callback
        </button>
      </form>
    </div>
  );
}
