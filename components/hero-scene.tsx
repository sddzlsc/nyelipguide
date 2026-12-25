export function HeroScene() {
  return (
    <svg
      className="hero-scene"
      viewBox="0 0 720 620"
      role="img"
      aria-label="Ilustrasi orisinal pengendara motor NYELIP! menyelinap di antara mobil dengan petunjuk empat kota: TB Simatupang, Kopo, Tunjungan, dan Medan."
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="hero-halftone"
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.3" fill="#10140F" opacity=".55" />
        </pattern>
        <clipPath id="hero-clip">
          <rect width="720" height="620" />
        </clipPath>
      </defs>

      <g clipPath="url(#hero-clip)">
        <rect width="720" height="620" fill="#F5D04B" />
        <rect width="720" height="620" fill="url(#hero-halftone)" opacity=".18" />
        <circle cx="532" cy="166" r="162" fill="#F25A2B" />
        <path
          d="M0 275 C90 240 130 238 210 255 C285 271 318 248 390 253 C470 258 520 235 610 241 C660 244 701 251 720 263 L720 336 H0Z"
          fill="#10140F"
        />

        {/* Skyline */}
        <g fill="#293124">
          <rect x="0" y="214" width="58" height="86" />
          <rect x="54" y="186" width="54" height="114" />
          <path d="M126 300V244l28-18 28 18v56Z" />
          <rect x="206" y="214" width="48" height="86" />
          <rect x="448" y="195" width="52" height="105" />
          <path d="M511 300V230l34-19 34 19v70Z" />
          <rect x="583" y="219" width="52" height="81" />
          <rect x="640" y="200" width="80" height="100" />
        </g>
        <g fill="#F5D04B" opacity=".7">
          <rect x="64" y="199" width="7" height="11" />
          <rect x="82" y="199" width="7" height="11" />
          <rect x="64" y="223" width="7" height="11" />
          <rect x="82" y="223" width="7" height="11" />
          <rect x="464" y="213" width="7" height="11" />
          <rect x="481" y="213" width="7" height="11" />
          <rect x="464" y="237" width="7" height="11" />
          <rect x="599" y="235" width="7" height="11" />
          <rect x="616" y="235" width="7" height="11" />
          <rect x="660" y="220" width="8" height="11" />
          <rect x="680" y="220" width="8" height="11" />
        </g>

        {/* Road */}
        <path d="M268 285H452L741 620H-21Z" fill="#181C17" />
        <path
          d="M291 316 14 620M429 316 706 620"
          fill="none"
          stroke="#C8F24A"
          strokeWidth="7"
          strokeDasharray="30 22"
          opacity=".8"
        />
        <path
          d="M360 302V620"
          fill="none"
          stroke="#F4EEDF"
          strokeWidth="8"
          strokeDasharray="22 27"
          opacity=".28"
        />
        <path d="M273 290H447" stroke="#F4EEDF" strokeWidth="3" opacity=".4" />

        {/* Traffic light */}
        <g>
          <path
            d="M93 476V181"
            stroke="#10140F"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <rect
            x="55"
            y="118"
            width="78"
            height="151"
            rx="22"
            fill="#10140F"
          />
          <circle cx="94" cy="153" r="18" fill="#FF6B42" />
          <circle cx="94" cy="193" r="18" fill="#6C5424" />
          <circle cx="94" cy="233" r="18" fill="#315337" />
          <circle cx="94" cy="153" r="28" fill="#FF6B42" opacity=".13" />
          <rect x="68" y="276" width="52" height="42" rx="4" fill="#F4EEDF" />
          <text
            x="94"
            y="296"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#10140F"
          >
            MERAH
          </text>
          <text
            x="94"
            y="310"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            fill="#D84326"
          >
            −500
          </text>
        </g>

        {/* Direction signs */}
        <g>
          <path
            d="M617 416V234"
            stroke="#10140F"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <g transform="rotate(-3 610 188)">
            <rect
              x="504"
              y="165"
              width="212"
              height="45"
              rx="7"
              fill="#F4EEDF"
              stroke="#10140F"
              strokeWidth="5"
            />
            <path
              d="m530 222 9-8 9 8M539 214v16"
              fill="none"
              stroke="#10140F"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text
              x="553"
              y="194"
              fontSize="16.5"
              fontWeight="900"
              letterSpacing=".4"
              fill="#10140F"
            >
              TB SIMATUPANG
            </text>
          </g>
          <g transform="rotate(3 610 246)">
            <rect
              x="528"
              y="223"
              width="188"
              height="45"
              rx="7"
              fill="#C8F24A"
              stroke="#10140F"
              strokeWidth="5"
            />
            <text
              x="548"
              y="252"
              fontSize="16.5"
              fontWeight="900"
              letterSpacing=".4"
              fill="#10140F"
            >
              KOPO · BANDUNG
            </text>
          </g>
          <g transform="rotate(-2 610 304)">
            <rect
              x="486"
              y="281"
              width="230"
              height="45"
              rx="7"
              fill="#F25A2B"
              stroke="#10140F"
              strokeWidth="5"
            />
            <text
              x="505"
              y="310"
              fontSize="15.5"
              fontWeight="900"
              letterSpacing=".4"
              fill="#F4EEDF"
            >
              TUNJUNGAN · SURABAYA
            </text>
          </g>
          <g transform="rotate(2 610 362)">
            <rect
              x="533"
              y="339"
              width="183"
              height="45"
              rx="7"
              fill="#F4EEDF"
              stroke="#10140F"
              strokeWidth="5"
            />
            <text
              x="562"
              y="368"
              fontSize="16.5"
              fontWeight="900"
              letterSpacing=".4"
              fill="#10140F"
            >
              MEDAN — BINJAI
            </text>
          </g>
        </g>

        {/* Mid-distance traffic */}
        <g opacity=".92">
          <rect x="298" y="316" width="40" height="27" rx="8" fill="#F4EEDF" />
          <rect x="305" y="307" width="26" height="17" rx="6" fill="#F25A2B" />
          <rect x="404" y="337" width="46" height="30" rx="8" fill="#F25A2B" />
          <rect x="410" y="327" width="33" height="18" rx="6" fill="#F4EEDF" />
        </g>

        {/* Left car */}
        <g transform="translate(5 408) rotate(-4 110 86)">
          <rect
            x="0"
            y="43"
            width="224"
            height="155"
            rx="36"
            fill="#F25A2B"
            stroke="#10140F"
            strokeWidth="9"
          />
          <rect
            x="38"
            y="2"
            width="150"
            height="85"
            rx="29"
            fill="#F5D04B"
            stroke="#10140F"
            strokeWidth="9"
          />
          <rect
            x="56"
            y="18"
            width="114"
            height="42"
            rx="15"
            fill="#10140F"
          />
          <path
            d="M85 22c7 15 8 23 8 35M142 22c-7 15-8 23-8 35"
            stroke="#F4EEDF"
            strokeWidth="3"
            opacity=".25"
          />
          <rect x="17" y="97" width="32" height="21" rx="7" fill="#F5D04B" />
          <rect x="176" y="97" width="32" height="21" rx="7" fill="#F5D04B" />
          <rect x="13" y="154" width="198" height="26" rx="13" fill="#10140F" />
          <rect x="82" y="109" width="60" height="27" rx="4" fill="#F4EEDF" />
          <text
            x="112"
            y="128"
            textAnchor="middle"
            fontSize="13"
            fontWeight="900"
            fill="#10140F"
          >
            B 1 NG
          </text>
          <rect x="15" y="171" width="50" height="34" rx="15" fill="#0D100C" />
          <rect x="160" y="171" width="50" height="34" rx="15" fill="#0D100C" />
        </g>

        {/* Right car */}
        <g transform="translate(492 382) rotate(4 105 90)">
          <rect
            x="0"
            y="55"
            width="216"
            height="155"
            rx="35"
            fill="#C8F24A"
            stroke="#10140F"
            strokeWidth="9"
          />
          <rect
            x="38"
            y="8"
            width="142"
            height="83"
            rx="28"
            fill="#F4EEDF"
            stroke="#10140F"
            strokeWidth="9"
          />
          <rect
            x="55"
            y="24"
            width="109"
            height="42"
            rx="15"
            fill="#10140F"
          />
          <rect x="15" y="112" width="31" height="22" rx="7" fill="#F25A2B" />
          <rect x="170" y="112" width="31" height="22" rx="7" fill="#F25A2B" />
          <rect x="11" y="166" width="194" height="26" rx="13" fill="#10140F" />
          <rect x="77" y="125" width="62" height="26" rx="4" fill="#F4EEDF" />
          <text
            x="108"
            y="143"
            textAnchor="middle"
            fontSize="13"
            fontWeight="900"
            fill="#10140F"
          >
            B 2 NG
          </text>
          <rect x="13" y="181" width="49" height="33" rx="15" fill="#0D100C" />
          <rect x="154" y="181" width="49" height="33" rx="15" fill="#0D100C" />
        </g>

        {/* Rider: mirrors and handlebars */}
        <ellipse cx="360" cy="593" rx="96" ry="15" fill="#080A07" opacity=".4" />
        <path
          d="M318 423 286 378M402 423 438 375"
          stroke="#10140F"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <ellipse
          cx="277"
          cy="363"
          rx="25"
          ry="14"
          transform="rotate(-24 277 363)"
          fill="#10140F"
        />
        <ellipse
          cx="448"
          cy="360"
          rx="25"
          ry="14"
          transform="rotate(24 448 360)"
          fill="#10140F"
        />
        <path
          d="M258 433Q360 410 464 433"
          fill="none"
          stroke="#10140F"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M258 433Q360 410 464 433"
          fill="none"
          stroke="#F4EEDF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".55"
        />

        {/* Rider arms */}
        <path
          d="M318 386Q288 392 265 431"
          fill="none"
          stroke="#10140F"
          strokeWidth="35"
          strokeLinecap="round"
        />
        <path
          d="M403 385Q435 391 457 430"
          fill="none"
          stroke="#10140F"
          strokeWidth="35"
          strokeLinecap="round"
        />
        <path
          d="M318 386Q288 392 265 431"
          fill="none"
          stroke="#C8F24A"
          strokeWidth="23"
          strokeLinecap="round"
        />
        <path
          d="M403 385Q435 391 457 430"
          fill="none"
          stroke="#C8F24A"
          strokeWidth="23"
          strokeLinecap="round"
        />
        <circle cx="264" cy="433" r="13" fill="#F4EEDF" stroke="#10140F" strokeWidth="7" />
        <circle cx="458" cy="432" r="13" fill="#F4EEDF" stroke="#10140F" strokeWidth="7" />

        {/* Rear wheel and exhaust */}
        <rect x="326" y="491" width="68" height="99" rx="28" fill="#0D100C" stroke="#10140F" strokeWidth="8" />
        <rect x="344" y="508" width="32" height="66" rx="14" fill="#353D32" />
        <path
          d="M330 524h60M330 540h60M330 556h60M330 572h60"
          stroke="#4A5244"
          strokeWidth="3"
          opacity=".8"
        />
        <rect x="290" y="526" width="44" height="17" rx="8.5" fill="#D8D5C7" stroke="#10140F" strokeWidth="7" />
        <rect x="386" y="526" width="44" height="17" rx="8.5" fill="#D8D5C7" stroke="#10140F" strokeWidth="7" />

        {/* Rear cowl and seat */}
        <path
          d="M304 455Q360 428 416 455L409 520Q360 540 311 520Z"
          fill="#F25A2B"
          stroke="#10140F"
          strokeWidth="9"
        />
        <path d="M352 453h16l4 66h-24Z" fill="#F4EEDF" opacity=".9" />
        <rect x="334" y="468" width="52" height="22" rx="10" fill="#10140F" />
        <rect x="341" y="474" width="38" height="10" rx="5" fill="#F5D04B" />

        {/* Rider legs */}
        <path
          d="M314 450Q298 487 306 536L342 536 345 456Z"
          fill="#272D24"
          stroke="#10140F"
          strokeWidth="8"
        />
        <path
          d="M406 450Q423 487 414 536L378 536 375 456Z"
          fill="#272D24"
          stroke="#10140F"
          strokeWidth="8"
        />
        <path
          d="M300 531h44l3 26h-53Z"
          fill="#F4EEDF"
          stroke="#10140F"
          strokeWidth="7"
        />
        <path
          d="M379 531h44l7 26h-54Z"
          fill="#F4EEDF"
          stroke="#10140F"
          strokeWidth="7"
        />

        {/* Rider torso */}
        <path
          d="M313 363Q360 338 407 363L421 445Q360 460 299 445Z"
          fill="#C8F24A"
          stroke="#10140F"
          strokeWidth="9"
        />
        <path
          d="M310 405Q360 419 410 405"
          fill="none"
          stroke="#F4EEDF"
          strokeWidth="11"
          opacity=".95"
        />
        <path
          d="M360 343V453"
          stroke="#10140F"
          strokeWidth="3"
          opacity=".35"
        />
        <rect x="334" y="421" width="52" height="24" rx="6" fill="#10140F" />
        <text
          x="360"
          y="438"
          textAnchor="middle"
          fontSize="13"
          fontWeight="900"
          letterSpacing="1.2"
          fill="#C8F24A"
        >
          NG
        </text>

        {/* Helmet */}
        <circle cx="360" cy="309" r="49" fill="#F4EEDF" stroke="#10140F" strokeWidth="9" />
        <path
          d="M359 262Q376 281 376 321"
          fill="none"
          stroke="#F25A2B"
          strokeWidth="12"
        />
        <path
          d="M332 280Q360 263 389 280"
          fill="none"
          stroke="#10140F"
          strokeWidth="5"
          opacity=".35"
        />
        <rect x="344" y="329" width="32" height="8" rx="4" fill="#10140F" opacity=".75" />

        {/* License plate */}
        <rect x="333" y="521" width="54" height="27" rx="5" fill="#F4EEDF" stroke="#10140F" strokeWidth="5" />
        <text
          x="360"
          y="540"
          textAnchor="middle"
          fontSize="13"
          fontWeight="900"
          letterSpacing="1"
          fill="#10140F"
        >
          NYL
        </text>

        {/* Small moving marks */}
        <g stroke="#C8F24A" strokeWidth="6" strokeLinecap="round">
          <path d="M180 485h36M162 501h27" />
          <path d="M529 460h31M546 476h23" />
        </g>
      </g>
    </svg>
  );
}
