import React from 'react';

const WHATSAPP_PATH =
  'M35.176 12.832A15.72 15.72 0 0 0 24.028 8.2c-8.698 0-15.774 7.075-15.777 15.774a15.72 15.72 0 0 0 2.105 7.887L8.12 40l8.341-2.188a15.75 15.75 0 0 0 7.561 1.926h.007c8.696 0 15.773-7.076 15.776-15.775a15.69 15.69 0 0 0-4.629-11.131ZM24.028 37.072h-.006a13.09 13.09 0 0 1-6.674-1.828l-.479-.284-4.95 1.298 1.321-4.827-.312-.496a13.06 13.06 0 0 1-2.004-6.961c.003-7.23 5.887-13.112 13.119-13.112 3.503.001 6.795 1.367 9.272 3.846a13.04 13.04 0 0 1 3.838 9.274c-.003 7.23-5.887 13.112-13.125 13.112Zm7.197-9.82c-.394-.198-2.334-1.152-2.696-1.284-.361-.131-.624-.197-.887.198-.263.394-1.019 1.283-1.249 1.546-.23.263-.46.296-.854.099-.394-.198-1.666-.614-3.173-1.958-1.173-1.046-1.965-2.338-2.195-2.732-.23-.395-.025-.608.173-.805.177-.177.394-.46.592-.691.197-.23.263-.394.394-.657.132-.263.066-.493-.033-.691-.098-.197-.887-2.138-1.216-2.927-.32-.769-.646-.664-.887-.677-.23-.011-.493-.014-.756-.014s-.69.099-1.052.493c-.362.395-1.38 1.35-1.38 3.29 0 1.94 1.413 3.816 1.61 4.079.198.263 2.782 4.248 6.739 5.956.941.406 1.676.649 2.249.831.945.3 1.805.258 2.485.156.758-.113 2.334-.954 2.663-1.875.329-.921.329-1.711.23-1.875-.099-.165-.361-.263-.756-.46Z';

/**
 * Official monochrome WhatsApp mark for buttons, links, and icon slots.
 */
export function WhatsAppIcon({ className = 'h-4 w-4', ...props }) {
  return (
    <svg
      viewBox="6 6 36 36"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path fillRule="evenodd" clipRule="evenodd" d={WHATSAPP_PATH} />
    </svg>
  );
}

/**
 * Official full-color WhatsApp circular emblem (#25D366 + crisp white mark).
 */
export function WhatsAppBadgeIcon({ className = 'h-14 w-14', ...props }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="24" cy="24" r="24" fill="#25D366" />
      <path fill="#FFFFFF" fillRule="evenodd" clipRule="evenodd" d={WHATSAPP_PATH} />
    </svg>
  );
}

export default WhatsAppIcon;
