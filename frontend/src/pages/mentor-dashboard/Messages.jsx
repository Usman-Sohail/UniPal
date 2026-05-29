import { Clock } from "lucide-react";

const Messages = () => (
  <div>
    <h1 className="font-display font-semibold text-[26px] text-ink mb-6">Messages</h1>

    <div className="bg-surface border border-line rounded-xl p-12 flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-full bg-accent-soft flex items-center justify-center mb-4">
        <Clock size={22} className="text-accent" />
      </div>
      <h2 className="font-display font-semibold text-[20px] text-ink mb-2">Coming soon</h2>
      <p className="text-ink-2 text-[14.5px] max-w-sm">
        Live chat with mentees is under development. For now, students can contact you
        directly using the details on your profile.
      </p>
    </div>
  </div>
);

export default Messages;
