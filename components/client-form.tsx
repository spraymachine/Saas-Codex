export function ClientForm() {
  return (
    <form className="ssg-panel grid gap-4 rounded-lg p-5 md:grid-cols-2 xl:grid-cols-1">
      <label>
        <span className="text-sm font-medium text-slate-800">Customer / Client name</span>
        <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" placeholder="Aarav Shah" />
        <span className="mt-1.5 block text-xs text-slate-500">Primary profile name used across batches.</span>
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Phone</span>
        <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" placeholder="9876543210" />
        <span className="mt-1.5 block text-xs text-slate-500">Used for duplicate detection and reminders.</span>
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Emergency Contact / Alternate Contact</span>
        <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" placeholder="Parent or alternate contact" />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Tags</span>
        <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" placeholder="regular, junior" />
      </label>
      <button type="button" className="rounded-lg bg-slate-950 px-4 py-3 font-medium text-white transition hover:bg-slate-800 active:translate-y-[1px] md:col-span-2 xl:col-span-1">
        Save customer / client
      </button>
    </form>
  );
}
