type PearProps = {
  size?: number;
  className?: string;
  /** 0 = unripe (soft green), 1 = ripe (mid green + blush) */
  ripeness?: number;
};

/**
 * A hand-drawn pear. viewBox is 48x60 with the pear centered
 * horizontally and its stem at the top.
 */
export default function Pear({ size = 48, className, ripeness = 1 }: PearProps) {
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 48 60"
      className={className}
      aria-hidden="true"
    >
      {/* stem */}
      <path
        d="M24 9 C 24 5.5, 25.5 3, 28 1.5"
        fill="none"
        stroke="var(--soil)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* leaf on the stem */}
      <path
        d="M26 6 C 32 0, 40 2, 41 4 C 38 9, 30 10, 26 6 Z"
        fill="var(--green-accent)"
        opacity="0.9"
      />
      {/* body */}
      <path
        d="M24 9
           C 28 9, 29 15, 30 20
           C 31 25, 36 27, 37 34
           C 38 44, 32 51, 24 51
           C 16 51, 10 44, 11 34
           C 12 27, 17 25, 18 20
           C 19 15, 20 9, 24 9 Z"
        fill="var(--green-soft)"
      />
      {/* ripe overlay */}
      <path
        d="M24 9
           C 28 9, 29 15, 30 20
           C 31 25, 36 27, 37 34
           C 38 44, 32 51, 24 51
           C 16 51, 10 44, 11 34
           C 12 27, 17 25, 18 20
           C 19 15, 20 9, 24 9 Z"
        fill="var(--green-mid)"
        style={{ opacity: ripeness, transition: "opacity 0.4s ease" }}
      />
      {/* blush spot */}
      <ellipse
        cx="30"
        cy="38"
        rx="6.5"
        ry="8"
        fill="var(--pear-blush)"
        style={{ opacity: 0.55 * ripeness, transition: "opacity 0.4s ease" }}
      />
      {/* highlight */}
      <ellipse cx="17.5" cy="33" rx="3" ry="5.5" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}
