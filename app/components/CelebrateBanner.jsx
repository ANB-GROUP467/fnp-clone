export default function CelebrateBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#FAF7F0] to-[#F3ECDD] px-5 pb-0 pt-7">
      <h2 className="relative z-10 max-w-[230px] text-[26px] font-extrabold leading-tight text-[#C6A868]">
        Celebrate Every Feeling
      </h2>

      <div className="relative mt-4 h-[150px] w-full">
        <svg
          viewBox="0 0 700 260"
          className="absolute bottom-0 left-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ground shadow */}
          <ellipse
            cx="350"
            cy="248"
            rx="330"
            ry="8"
            fill="#1F4A44"
            opacity="0.05"
          />

          {/* balloons */}
          <g>
            <line
              x1="440"
              y1="70"
              x2="440"
              y2="155"
              stroke="#B08D42"
              strokeWidth="1.5"
            />
            <ellipse cx="440" cy="45" rx="26" ry="30" fill="#B08D42" />
            <path d="M434 72 l6 9 l6 -9 Z" fill="#B08D42" />
          </g>
          <g>
            <line
              x1="480"
              y1="90"
              x2="480"
              y2="160"
              stroke="#1F4A44"
              strokeWidth="1.5"
            />
            <ellipse cx="480" cy="65" rx="22" ry="26" fill="#1F4A44" />
            <path d="M475 88 l5 8 l5 -8 Z" fill="#1F4A44" />
          </g>

          {/* teddy bear */}
          <g transform="translate(55,150)">
            <circle cx="35" cy="10" r="14" fill="#B08D42" />
            <circle cx="12" cy="0" r="8" fill="#B08D42" />
            <circle cx="58" cy="0" r="8" fill="#B08D42" />
            <ellipse cx="35" cy="55" rx="32" ry="34" fill="#B08D42" />
            <circle cx="27" cy="10" r="2.3" fill="#1F4A44" />
            <circle cx="43" cy="10" r="2.3" fill="#1F4A44" />
            <ellipse cx="35" cy="17" rx="6" ry="4.5" fill="#F5EFDD" />
            <ellipse
              cx="35"
              cy="55"
              rx="14"
              ry="15"
              fill="#F5EFDD"
              opacity="0.65"
            />
            <circle cx="10" cy="55" r="9" fill="#B08D42" />
            <circle cx="60" cy="55" r="9" fill="#B08D42" />
            <circle cx="20" cy="82" r="10" fill="#B08D42" />
            <circle cx="50" cy="82" r="10" fill="#B08D42" />
          </g>

          {/* small gift box beside bear */}
          <g transform="translate(128,178)">
            <rect x="0" y="10" width="30" height="26" rx="3" fill="#1F4A44" />
            <rect x="0" y="10" width="30" height="7" fill="#173F36" />
            <rect x="12" y="0" width="6" height="36" fill="#B08D42" />
            <path
              d="M15 0 C 2 -6 0 8 15 6 C 30 8 28 -6 15 0 Z"
              fill="#B08D42"
            />
          </g>

          {/* cake with candles */}
          <g transform="translate(190,140)">
            <rect
              x="0"
              y="45"
              width="72"
              height="45"
              rx="6"
              fill="#FBF8F1"
              stroke="#EADFC5"
              strokeWidth="2"
            />
            <rect x="0" y="70" width="72" height="20" rx="6" fill="#F5EFDD" />
            <rect
              x="20"
              y="10"
              width="5"
              height="35"
              fill="#FBF8F1"
              stroke="#B08D42"
              strokeWidth="1.2"
            />
            <rect
              x="35"
              y="4"
              width="5"
              height="41"
              fill="#FBF8F1"
              stroke="#B08D42"
              strokeWidth="1.2"
            />
            <rect
              x="50"
              y="14"
              width="5"
              height="31"
              fill="#FBF8F1"
              stroke="#B08D42"
              strokeWidth="1.2"
            />
            <circle cx="22.5" cy="8" r="4" fill="#B08D42" />
            <circle cx="37.5" cy="2" r="4" fill="#B08D42" />
            <circle cx="52.5" cy="12" r="4" fill="#B08D42" />
          </g>

          {/* medium green gift box with bow */}
          <g transform="translate(285,120)">
            <rect x="0" y="25" width="64" height="65" rx="4" fill="#1F4A44" />
            <rect x="0" y="25" width="64" height="15" fill="#173F36" />
            <rect x="26" y="0" width="12" height="90" fill="#B08D42" />
            <path
              d="M32 0 C 8 -12 2 18 32 14 C 62 18 56 -12 32 0 Z"
              fill="#B08D42"
            />
          </g>

          {/* tall cream gift box */}
          <g transform="translate(378,95)">
            <rect
              x="0"
              y="15"
              width="52"
              height="95"
              rx="4"
              fill="#F5EFDD"
              stroke="#EADFC5"
              strokeWidth="2"
            />
            <rect
              x="0"
              y="15"
              width="52"
              height="16"
              fill="#EADFC5"
              opacity="0.6"
            />
            <rect x="21" y="0" width="10" height="110" fill="#B08D42" />
          </g>

          {/* flower bouquet */}
          <g transform="translate(475,95)">
            <path
              d="M40 145 C 22 105 22 70 40 45"
              stroke="#1F4A44"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M40 145 C 58 105 58 70 40 45"
              stroke="#1F4A44"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M40 145 L40 45"
              stroke="#1F4A44"
              strokeWidth="4"
              fill="none"
            />

            {/* wrap */}
            <path
              d="M8 145 L72 145 L58 100 L22 100 Z"
              fill="#B08D42"
              opacity="0.9"
            />

            {/* leaves */}
            <ellipse
              cx="18"
              cy="105"
              rx="11"
              ry="5.5"
              fill="#1F4A44"
              transform="rotate(-30 18 105)"
            />
            <ellipse
              cx="62"
              cy="105"
              rx="11"
              ry="5.5"
              fill="#1F4A44"
              transform="rotate(30 62 105)"
            />

            {/* flowers */}
            <g transform="translate(40,38)">
              <circle cx="0" cy="-15" r="9" fill="#EADFC5" />
              <circle cx="14" cy="-6" r="9" fill="#EADFC5" />
              <circle cx="14" cy="10" r="9" fill="#EADFC5" />
              <circle cx="0" cy="19" r="9" fill="#EADFC5" />
              <circle cx="-14" cy="10" r="9" fill="#EADFC5" />
              <circle cx="-14" cy="-6" r="9" fill="#EADFC5" />
              <circle cx="0" cy="0" r="9" fill="#B08D42" />
            </g>
            <g transform="translate(14,60)">
              <circle cx="0" cy="-11" r="6.5" fill="#F5EFDD" />
              <circle cx="10" cy="-4" r="6.5" fill="#F5EFDD" />
              <circle cx="10" cy="7" r="6.5" fill="#F5EFDD" />
              <circle cx="0" cy="13" r="6.5" fill="#F5EFDD" />
              <circle cx="-10" cy="7" r="6.5" fill="#F5EFDD" />
              <circle cx="-10" cy="-4" r="6.5" fill="#F5EFDD" />
              <circle cx="0" cy="0" r="7" fill="#173F36" />
            </g>
            <g transform="translate(66,60)">
              <circle cx="0" cy="-11" r="6.5" fill="#EADFC5" />
              <circle cx="10" cy="-4" r="6.5" fill="#EADFC5" />
              <circle cx="10" cy="7" r="6.5" fill="#EADFC5" />
              <circle cx="0" cy="13" r="6.5" fill="#EADFC5" />
              <circle cx="-10" cy="7" r="6.5" fill="#EADFC5" />
              <circle cx="-10" cy="-4" r="6.5" fill="#EADFC5" />
              <circle cx="0" cy="0" r="7" fill="#B08D42" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
