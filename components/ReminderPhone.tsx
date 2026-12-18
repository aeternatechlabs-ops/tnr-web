import { reminders } from "@/lib/content";

const samples = [
  "Your next hearing is fixed for 14 March. Court and time are in your case file.",
  "Reminder: your hearing is on 14 March. Please keep your documents ready.",
  "Your hearing is in 48 hours, on 14 March. Your advocate will meet you at court.",
];

export default function ReminderPhone() {
  return (
    <figure className="mx-auto w-full max-w-[340px] rounded-[2rem] border-[3px] border-ink bg-white p-4 shadow-[0_18px_40px_-24px_rgba(74,36,48,0.45)]">
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-line" aria-hidden />
      <ol className="grid gap-3">
        {samples.map((s, i) => (
          <li key={i} className="rounded-2xl rounded-tl-sm bg-mist p-3.5 text-[0.95rem] leading-snug">
            <span className="mb-1 block text-sm font-semibold text-brass">{reminders[i].t}</span>
            {s}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-center text-sm text-ink2">Sample messages. Wording is set by the firm.</figcaption>
    </figure>
  );
}
