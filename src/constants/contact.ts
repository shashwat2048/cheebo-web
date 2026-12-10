/** Public contact details, shown on the support page and used by the email forms. */
export const contact = {
  email: process.env.NEXT_PUBLIC_CHEEBO_SUPPORT_EMAIL || "social@cheebo.in",
  phone: "+91 9988998987",
  partnerships: "partnerships@cheebo.in",
  grievance: "grievance@cheebo.in",
  company: "Sofnics Tech Labs Pvt. Ltd.",
  address: [
    "3rd Floor, B-12,",
    "Kh No.82/9, Mahavir Enclave",
    "New Delhi, South West Delhi",
    "Delhi - 110045, India",
  ],
} as const;
