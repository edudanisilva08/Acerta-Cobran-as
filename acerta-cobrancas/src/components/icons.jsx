export const LogoIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
    <polygon points="14,3 25,14 14,25 3,14" fill="none" stroke="#25A9D6" strokeWidth="2.2" strokeLinejoin="round" />
    <polygon points="22,11 33,22 22,33 11,22" fill="#20C997" />
    <polygon points="18,15 25,22 18,29 11,22" fill="#0755B8" fillOpacity=".85" />
  </svg>
);

export const AvatarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
    <polygon points="14,3 25,14 14,25 3,14" fill="none" stroke="#25A9D6" strokeWidth="2.4" strokeLinejoin="round" />
    <polygon points="22,11 33,22 22,33 11,22" fill="#20C997" />
  </svg>
);

export const TelegramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 4L3 11l6 2.2L11 20l3-4.5 4.5 3.3z" />
    <path d="M9 13.2L21 4" />
  </svg>
);

const CHAT_PATH = "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z";

export const ChatIcon = ({ size = 24, color = "#25A9D6" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round">
    <path d={CHAT_PATH} />
  </svg>
);

export const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="#25A9D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l3 3 5-6" />
  </svg>
);

export const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
  </svg>
);

export const SendIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M4 12l16-8-6 16-3-7-7-1z" fill="currentColor" />
  </svg>
);
