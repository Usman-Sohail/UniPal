import { useState } from "react";

function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex items-center justify-between py-3 cursor-pointer">
      <span className="text-[14.5px] text-ink-2">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-[22px] rounded-full transition-colors ${
          checked ? "bg-accent" : "bg-line"
        }`}
      >
        <span
          className={`absolute top-[3px] left-[3px] w-4 h-4 bg-white rounded-full shadow transition-transform ${
            checked ? "translate-x-[18px]" : "translate-x-0"
          }`}
        />
      </button>
    </label>
  );
}

const SettingsPage = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [dataSharing, setDataSharing]               = useState(true);
  const [trackingOptIn, setTrackingOptIn]           = useState(true);

  const inputClass =
    "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

  return (
    <div className="max-w-[520px]">
      <h1 className="font-display font-semibold text-[28px] text-ink mb-6">
        Settings
      </h1>

      {/* Notifications */}
      <div className="bg-surface border border-line rounded-xl p-6 mb-4">
        <h2 className="font-display font-semibold text-[17px] text-ink mb-1">
          Notifications
        </h2>
        <p className="text-ink-3 text-[13px] mb-3">
          Choose what you want to hear about.
        </p>
        <div className="divide-y divide-line-2">
          <Toggle
            checked={emailNotifications}
            onChange={setEmailNotifications}
            label="Email notifications"
          />
        </div>
      </div>

      {/* Privacy */}
      <div className="bg-surface border border-line rounded-xl p-6 mb-4">
        <h2 className="font-display font-semibold text-[17px] text-ink mb-1">
          Privacy
        </h2>
        <p className="text-ink-3 text-[13px] mb-3">
          Control how your data is used.
        </p>
        <div className="divide-y divide-line-2">
          <Toggle
            checked={dataSharing}
            onChange={setDataSharing}
            label="Share data with third parties"
          />
          <Toggle
            checked={trackingOptIn}
            onChange={setTrackingOptIn}
            label="Allow analytics &amp; tracking"
          />
        </div>
      </div>

      {/* Password */}
      <div className="bg-surface border border-line rounded-xl p-6">
        <h2 className="font-display font-semibold text-[17px] text-ink mb-1">
          Change password
        </h2>
        <p className="text-ink-3 text-[13px] mb-4">
          Leave blank to keep your current password.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
              Current password
            </label>
            <input type="password" placeholder="••••••••" className={inputClass} />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
              New password
            </label>
            <input type="password" placeholder="••••••••" className={inputClass} />
          </div>
          <button
            type="button"
            className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
          >
            Update password
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
