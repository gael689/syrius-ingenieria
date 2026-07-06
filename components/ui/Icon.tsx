import type { ReactElement, SVGProps } from "react";

/**
 * Set de íconos de línea propio (sin librerías, docs del brief). Trazo sobrio
 * navy/gris, estilo consistente. Se colorean con `currentColor`.
 */
export type IconName =
  | "shield"
  | "chat"
  | "wrench"
  | "package"
  | "cpu"
  | "gauge"
  | "valve"
  | "arrowRight"
  | "check";

const paths: Record<IconName, ReactElement> = {
  shield: <path d="M12 3l7 2.6v5.2c0 4.4-3 7.4-7 8.9-4-1.5-7-4.5-7-8.9V5.6L12 3z" />,
  chat: (
    <>
      <path d="M4 5.5h16v10H9.5L5 19.5v-4H4a0 0 0 010 0v-10z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </>
  ),
  wrench: (
    <path d="M15.5 6.3a3.4 3.4 0 01-4.4 4.4l-5.4 5.4a1.6 1.6 0 002.2 2.2l5.4-5.4a3.4 3.4 0 004.4-4.4l-2.3 2.3-2.2-.6-.6-2.2 2.3-2.3z" />
  ),
  package: (
    <>
      <path d="M12 3.2l8 4v9.6l-8 4-8-4V7.2l8-4z" />
      <path d="M4 7.2l8 4 8-4M12 11.2v9.6" />
    </>
  ),
  cpu: (
    <>
      <path d="M6.5 6.5h11v11h-11z" />
      <path d="M10 10h4v4h-4z" />
      <path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.5 17a8 8 0 1115 0" />
      <path d="M12 13l3.5-3" />
      <path d="M4.5 17h15" />
    </>
  ),
  valve: (
    <>
      <path d="M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" />
      <path d="M12 3v3M9.5 4.5h5M12 15.5V21M8 21h8" />
    </>
  ),
  arrowRight: <path d="M5 12h13M12.5 6l6 6-6 6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
