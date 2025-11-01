import { CheckCircle } from 'lucide-react';

interface CertifiedStampProps {
  className?: string;
}

export function CertifiedStamp({ className = "" }: CertifiedStampProps) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={`${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Circle with gradient */}
      <defs>
        <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff6b3d" />
          <stop offset="100%" stopColor="#ffb347" />
        </linearGradient>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="rgba(0,0,0,0.2)" />
        </filter>
      </defs>
      
      {/* Main outer circle */}
      <circle
        cx="150"
        cy="150"
        r="140"
        fill="url(#orangeGradient)"
        stroke="#2b4a8c"
        strokeWidth="8"
        filter="url(#shadow)"
      />
      
      {/* Inner decorative circle */}
      <circle
        cx="150"
        cy="150"
        r="120"
        fill="none"
        stroke="#2b4a8c"
        strokeWidth="3"
        strokeDasharray="10,5"
        opacity="0.7"
      />
      
      {/* Center circle background */}
      <circle
        cx="150"
        cy="150"
        r="85"
        fill="white"
        stroke="#2b4a8c"
        strokeWidth="4"
      />
      
      {/* Checkmark circle */}
      <circle
        cx="150"
        cy="110"
        r="25"
        fill="#2b4a8c"
      />
      
      {/* Checkmark */}
      <path
        d="M 135 110 L 145 120 L 165 100"
        stroke="white"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* CERTIFIED text */}
      <text
        x="150"
        y="160"
        textAnchor="middle"
        fill="#2b4a8c"
        fontSize="24"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        CERTIFIED
      </text>
      
      {/* Year */}
      <text
        x="150"
        y="180"
        textAnchor="middle"
        fill="#ff6b3d"
        fontSize="16"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        2025
      </text>
      
      {/* Decorative stars */}
      <g fill="#ffb347">
        {/* Top star */}
        <path
          d="M 150 25 L 155 40 L 170 40 L 158 50 L 163 65 L 150 55 L 137 65 L 142 50 L 130 40 L 145 40 Z"
        />
        
        {/* Bottom star */}
        <path
          d="M 150 275 L 155 260 L 170 260 L 158 250 L 163 235 L 150 245 L 137 235 L 142 250 L 130 260 L 145 260 Z"
        />
        
        {/* Left star */}
        <path
          d="M 25 150 L 40 155 L 40 170 L 50 158 L 65 163 L 55 150 L 65 137 L 50 142 L 40 130 L 40 145 Z"
        />
        
        {/* Right star */}
        <path
          d="M 275 150 L 260 155 L 260 170 L 250 158 L 235 163 L 245 150 L 235 137 L 250 142 L 260 130 L 260 145 Z"
        />
      </g>
      
      {/* Quality ribbon */}
      <g transform="rotate(45 150 150)">
        <rect
          x="140"
          y="200"
          width="20"
          height="60"
          fill="#2b4a8c"
          rx="3"
        />
        <text
          x="150"
          y="225"
          textAnchor="middle"
          fill="white"
          fontSize="8"
          fontWeight="bold"
          fontFamily="Arial, sans-serif"
          transform="rotate(90 150 225)"
        >
          QUALITY
        </text>
      </g>
    </svg>
  );
}