import type { SVGProps } from "react";

/* Íconos dibujados a mano, trazo uniforme de 1.75. */
const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "currentColor",
  strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false,
};

export const PhoneIcon = () => (
  <svg {...base}><path d="M5 4h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const ChatIcon = () => (
  <svg {...base}><path d="M4 20l1.2-3.7A8 8 0 1 1 8 19l-4 1Z" /><path d="M9 9.5c.3 2 2 3.8 4.5 4.5l1.2-1.2-1.7-1-.8.6c-.8-.4-1.4-1-1.8-1.8l.6-.8-1-1.7L9 9.5Z" /></svg>
);
export const MailIcon = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
);
export const PinIcon = () => (
  <svg {...base}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>
);
export const RouteIcon = () => (
  <svg {...base}><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16" /></svg>
);
export const FacebookIcon = () => (
  <svg {...base}><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5h-3v-2c0-.3.2-.5.5-.5Z" /></svg>
);
export const CloseIcon = () => (
  <svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const ClockIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const ArrowIcon = () => (
  <svg {...base} width={18} height={18}><path d="M7 17 17 7M8.5 7H17v8.5" /></svg>
);
export const MenuIcon = () => (
  <svg {...base}><path d="M4 7.5h16M4 12h16M4 16.5h10" /></svg>
);
