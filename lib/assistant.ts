export type AssistantLanguage = "en" | "kn";
export type AnswerId = "services" | "booking" | "reminders" | "courts" | "advice";

export const assistantCopy = {
  en: {
    trigger: "Ask a question",
    title: "Website assistant",
    note: "Questions about the firm only. No legal advice.",
    greeting: "Hello. I can answer common questions about the firm. I cannot give legal advice.",
    close: "Close assistant",
    input: "Type your question",
    send: "Send question",
    appointmentPrompt: "Need to speak with an advocate?",
    appointment: "Request an appointment",
    appointmentPageNote: "",
    fallback: "I can answer common questions about the firm, but I cannot give legal advice. Please request an appointment to speak with an advocate.",
    questions: {
      services: { q: "What do you handle?", a: "We handle property litigation, matters outside court, legal opinions, legal drafting and corporate drafting." },
      booking: { q: "How do I book?", a: "Use the appointment form. Our team will call you to confirm a time." },
      reminders: { q: "Will I get hearing reminders?", a: "Yes. Once a hearing date is recorded, you get a reminder that day, the next day and 48 hours before the hearing." },
      courts: { q: "Which courts do you appear in?", a: "We appear from the lower courts to the Karnataka High Court." },
      advice: { q: "Can you advise me here?", a: "No. This assistant cannot give legal advice. Please request an appointment to speak with an advocate." },
    },
  },
  kn: {
    trigger: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
    title: "ವೆಬ್‌ಸೈಟ್ ಸಹಾಯಕ",
    note: "ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಮಾತ್ರ. ಕಾನೂನು ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ.",
    greeting: "ನಮಸ್ಕಾರ. ನಮ್ಮ ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಬಲ್ಲೆ. ಇಲ್ಲಿ ಕಾನೂನು ಸಲಹೆ ನೀಡಲು ಸಾಧ್ಯವಿಲ್ಲ.",
    close: "ಸಹಾಯಕವನ್ನು ಮುಚ್ಚಿ",
    input: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ",
    send: "ಪ್ರಶ್ನೆಯನ್ನು ಕಳುಹಿಸಿ",
    appointmentPrompt: "ವಕೀಲರೊಂದಿಗೆ ಮಾತನಾಡಬೇಕೇ?",
    appointment: "ಭೇಟಿಗೆ ಸಮಯ ಕೋರಿ",
    appointmentPageNote: "ಭೇಟಿಯ ಅರ್ಜಿ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿದೆ.",
    fallback: "ನಮ್ಮ ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಮಾತ್ರ ಉತ್ತರಿಸಬಲ್ಲೆ. ಕಾನೂನು ಸಲಹೆಗಾಗಿ ವಕೀಲರೊಂದಿಗೆ ಮಾತನಾಡಲು ಭೇಟಿಗೆ ಸಮಯ ಕೋರಿ.",
    questions: {
      services: { q: "ನೀವು ಯಾವ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತೀರಿ?", a: "ನಾವು ಆಸ್ತಿ ವಿವಾದಗಳ ನ್ಯಾಯಾಲಯದ ಪ್ರಕರಣಗಳು, ನ್ಯಾಯಾಲಯದ ಹೊರಗಿನ ವಿಷಯಗಳು, ಕಾನೂನು ಅಭಿಪ್ರಾಯಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ಹಾಗೂ ಕಂಪನಿಗಳ ಕಾನೂನು ದಾಖಲೆಗಳ ಕರಡು ರಚನೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ." },
      booking: { q: "ಭೇಟಿಗೆ ಸಮಯ ಹೇಗೆ ಪಡೆಯುವುದು?", a: "ಭೇಟಿಗೆ ಸಮಯ ಕೋರುವ ಅರ್ಜಿಯನ್ನು ಭರ್ತಿ ಮಾಡಿ. ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಲು ನಮ್ಮ ತಂಡ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ." },
      reminders: { q: "ವಿಚಾರಣೆಯ ದಿನಾಂಕದ ನೆನಪಿನ ಸಂದೇಶಗಳು ಬರುತ್ತವೆಯೇ?", a: "ಹೌದು. ವಿಚಾರಣೆಯ ದಿನಾಂಕ ದಾಖಲಾದಾಗ, ಆ ದಿನ, ಮರುದಿನ ಮತ್ತು ವಿಚಾರಣೆಗೆ 48 ಗಂಟೆಗಳ ಮೊದಲು ನಿಮಗೆ ನೆನಪಿನ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತೇವೆ." },
      courts: { q: "ನೀವು ಯಾವ ನ್ಯಾಯಾಲಯಗಳಲ್ಲಿ ಹಾಜರಾಗುತ್ತೀರಿ?", a: "ನಮ್ಮ ವಕೀಲರು ಕೆಳ ನ್ಯಾಯಾಲಯಗಳಿಂದ ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್‌ವರೆಗೆ ಹಾಜರಾಗುತ್ತಾರೆ." },
      advice: { q: "ಇಲ್ಲಿ ಕಾನೂನು ಸಲಹೆ ಸಿಗುತ್ತದೆಯೇ?", a: "ಇಲ್ಲ. ಈ ಸಹಾಯಕ ಕಾನೂನು ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ. ವಕೀಲರೊಂದಿಗೆ ಮಾತನಾಡಲು ಭೇಟಿಗೆ ಸಮಯ ಕೋರಿ." },
    },
  },
} as const;

export const answerIds: AnswerId[] = ["services", "booking", "reminders", "courts", "advice"];

const patterns: [AnswerId, RegExp][] = [
  ["advice", /advic|advise|legal help|ಕಾನೂನು ಸಲಹೆ|ಸಲಹೆ ಸಿಗ|ಸಲಹೆ ನೀಡ/i],
  ["booking", /book|appointment|meet|schedule|call|ಭೇಟಿ|ಸಮಯ.*(ಪಡೆಯ|ಕೋರಿ|ನಿಗದಿ)|ಕರೆ/i],
  ["reminders", /remind|hearing|date|ವಿಚಾರಣೆ|ದಿನಾಂಕ|ನೆನಪಿನ/i],
  ["courts", /court|high court|district|sessions|ನ್ಯಾಯಾಲಯ|ಹೈಕೋರ್ಟ್/i],
  ["services", /handle|service|practice|area|property|opinion|draft|ಸೇವೆ|ಆಸ್ತಿ|ಅಭಿಪ್ರಾಯ|ಕರಡು|ವಿಷಯ/i],
];

export function answerFor(question: string): AnswerId | null {
  const q = question.trim();
  for (const id of answerIds) {
    if (q === assistantCopy.en.questions[id].q || q === assistantCopy.kn.questions[id].q) return id;
  }
  return patterns.find(([, pattern]) => pattern.test(q))?.[0] ?? null;
}
