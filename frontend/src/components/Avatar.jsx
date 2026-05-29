import { useState } from "react";

const Avatar = ({ src, name, alt, className = "" }) => {
  const [error, setError] = useState(false);

  const initials = name
    ?.trim()
    .split(/\s+/)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "?";

  if (src && !error) {
    return (
      <img
        src={src}
        alt={alt || name || "Avatar"}
        onError={() => setError(true)}
        className={`${className} object-cover`}
      />
    );
  }

  return (
    <div
      className={`${className} bg-accent-soft text-accent font-semibold flex items-center justify-center shrink-0`}
    >
      {initials}
    </div>
  );
};

export default Avatar;
