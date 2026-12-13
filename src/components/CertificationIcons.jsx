// Provider marks for the certification list. Drawn on a white tile, so the AWS wordmark uses ink.
export const AwsIcon = () => (
  <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
    <text x="32" y="29" textAnchor="middle" fontSize="17" fontWeight="700" fill="#232F3E" fontFamily="Arial, sans-serif">aws</text>
    <path d="M17 40c8.5 5.8 21 7.8 32.2 2.9" fill="none" stroke="#FF9900" strokeWidth="3.8" strokeLinecap="round" />
    <path d="M44.8 39.3l5 1.3-2.2 4.6" fill="none" stroke="#FF9900" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AzureIcon = () => (
  <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
    <path d="M14 51 30.2 13h10.4L24.4 51Z" fill="#0078D4" />
    <path d="M31.2 13H50L35.3 51H24.4Z" fill="#50A8F2" />
    <path d="M30.6 13 24.3 28.2l11 12.9L50 13Z" fill="#83C7FF" opacity="0.9" />
  </svg>
);

export const GoogleIcon = () => (
  <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
    <path d="M17.6 38.4a12.7 12.7 0 0 1 0-12.8l-6.2-4.8a22 22 0 0 0 0 22.4Z" fill="#FBBC05" />
    <path d="M32 18.7c3.2 0 6.1 1.1 8.4 3.1l5.6-5.6A21.1 21.1 0 0 0 32 11a21.8 21.8 0 0 0-20.6 9.8l6.2 4.8A12.8 12.8 0 0 1 32 18.7Z" fill="#EA4335" />
    <path d="M32 53a21 21 0 0 0 14.3-5.2l-5.8-5.7A12.9 12.9 0 0 1 17.6 38.4l-6.2 4.8A21.8 21.8 0 0 0 32 53Z" fill="#34A853" />
    <path d="M53 32c0-1.4-.1-2.8-.4-4.1H32v8.2h11.8a10.8 10.8 0 0 1-3.3 6l5.8 5.7C50.6 43.8 53 38.6 53 32Z" fill="#4285F4" />
  </svg>
);

export const certifications = [
  { provider: 'AWS', title: 'AWS Certified AI Practitioner', Icon: AwsIcon },
  { provider: 'Microsoft Azure', title: 'Microsoft Certified: Azure AI Fundamentals', Icon: AzureIcon },
  { provider: 'Google', title: 'AI Fundamentals', Icon: GoogleIcon },
];
