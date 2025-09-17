import { MessageCircle } from 'lucide-react';

export const Icons = {
  logo: (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M17 14V17C17 18.6569 15.6569 20 14 20H7.5C5.567 20 4 18.433 4 16.5V9.5C4 7.567 5.567 6 7.5 6H14C15.6569 6 17 7.34315 17 9V12" />
      <path d="M20 12H14" />
      <path d="M17 9L17 9" />
      <path d="M9 13H12" />
      <path d="M9 16H11" />
    </svg>
  ),
};
