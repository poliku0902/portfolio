export function QuickBitePreview() {
  return (
    <svg
      viewBox="0 0 680 430"
      role="img"
      aria-labelledby="qbTitle qbDesc"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <title id="qbTitle">QuickBite app design — three screens</title>
      <desc id="qbDesc">
        Home screen with search, categories and a 50% off promo; a cart screen with three line items
        and a checkout button; and an order-tracking screen with a route map and rider card.
      </desc>
      <defs>
        <clipPath id="qbPhone1">
          <rect x="52" y="30" width="168" height="350" rx="18" />
        </clipPath>
        <clipPath id="qbPhone2">
          <rect x="256" y="18" width="168" height="350" rx="18" />
        </clipPath>
        <clipPath id="qbPhone3">
          <rect x="460" y="30" width="168" height="350" rx="18" />
        </clipPath>
        <clipPath id="qbCard1">
          <rect x="64" y="262" width="68" height="76" rx="12" />
        </clipPath>
        <clipPath id="qbCard2">
          <rect x="140" y="262" width="68" height="76" rx="12" />
        </clipPath>
        <clipPath id="qbMap">
          <rect x="472" y="104" width="136" height="116" rx="12" />
        </clipPath>
      </defs>

      <g fontFamily="Geist Variable, Inter, system-ui, sans-serif">
        {/* Phone 1 — Home */}
        <g transform="translate(0, 12)">
          <rect x="52" y="30" width="168" height="350" rx="18" fill="#ffffff" />
          <g clipPath="url(#qbPhone1)">
            <rect x="119" y="39" width="34" height="7" rx="3.5" fill="#EDE6DC" />
            <text x="64" y="58" fontSize="6.5" fontWeight="700" fill="#2B2B2B">
              9:41
            </text>
            <rect x="192" y="53" width="2.5" height="5" rx="1" fill="#2B2B2B" />
            <rect x="196" y="51" width="2.5" height="7" rx="1" fill="#2B2B2B" />
            <rect x="200" y="49" width="2.5" height="9" rx="1" fill="#2B2B2B" />
            <rect
              x="205"
              y="50"
              width="9"
              height="6"
              rx="2"
              fill="none"
              stroke="#2B2B2B"
              strokeWidth="1"
            />
            <rect x="206.5" y="51.5" width="6" height="3" rx="1" fill="#2B2B2B" />

            <text x="64" y="82" fontSize="6.5" fill="#8A8A8A">
              Good morning
            </text>
            <text x="64" y="97" fontSize="13" fontWeight="700" fill="#2B2B2B">
              Josh
            </text>
            <circle cx="203" cy="88" r="11" fill="#FFE0C2" />
            <circle cx="203" cy="85" r="3.6" fill="#FF9E4A" />
            <path d="M196.5 96 a6.5 6.5 0 0 1 13 0" fill="#FF9E4A" />

            <rect x="64" y="108" width="144" height="22" rx="11" fill="#F5F0EA" />
            <circle cx="77" cy="119" r="4" fill="none" stroke="#A9A196" strokeWidth="1.3" />
            <line
              x1="80"
              y1="122"
              x2="83"
              y2="125"
              stroke="#A9A196"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <text x="88" y="122" fontSize="6" fill="#A9A196">
              Search food…
            </text>

            <rect x="64" y="138" width="44" height="18" rx="9" fill="#FF7A00" />
            <text x="86" y="150" fontSize="5.8" fontWeight="600" fill="#ffffff" textAnchor="middle">
              Burgers
            </text>
            <rect x="114" y="138" width="40" height="18" rx="9" fill="#F5F0EA" />
            <text x="134" y="150" fontSize="5.8" fill="#6B6259" textAnchor="middle">
              Drinks
            </text>
            <rect x="160" y="138" width="40" height="18" rx="9" fill="#F5F0EA" />
            <text x="180" y="150" fontSize="5.8" fill="#6B6259" textAnchor="middle">
              Snacks
            </text>

            <rect x="64" y="166" width="144" height="66" rx="12" fill="#FF7A00" />
            <circle cx="192" cy="190" r="30" fill="#ffffff" opacity="0.13" />
            <circle cx="176" cy="222" r="18" fill="#ffffff" opacity="0.1" />
            <text x="76" y="194" fontSize="13" fontWeight="700" fill="#ffffff">
              50% OFF
            </text>
            <text x="76" y="207" fontSize="6" fill="#FFE6CC">
              on your first order
            </text>
            <rect x="76" y="213" width="54" height="14" rx="7" fill="#ffffff" />
            <text x="103" y="223" fontSize="5.5" fontWeight="700" fill="#FF7A00" textAnchor="middle">
              Order now
            </text>

            <text x="64" y="252" fontSize="7.5" fontWeight="700" fill="#2B2B2B">
              Popular now
            </text>

            <g clipPath="url(#qbCard1)">
              <rect x="64" y="262" width="68" height="76" fill="#ffffff" />
              <rect x="64" y="262" width="68" height="42" fill="#FFE8D2" />
              <circle cx="98" cy="283" r="12" fill="#FFC58A" />
              <circle cx="98" cy="283" r="5" fill="#E89A4F" />
            </g>
            <rect
              x="64"
              y="262"
              width="68"
              height="76"
              rx="12"
              fill="none"
              stroke="#F0E9DE"
              strokeWidth="1"
            />
            <text x="70" y="314" fontSize="5.8" fontWeight="700" fill="#2B2B2B">
              Beef Burger
            </text>
            <text x="70" y="325" fontSize="6" fontWeight="700" fill="#FF7A00">
              ₱89
            </text>
            <text x="112" y="325" fontSize="4.8" fill="#A9A196">
              4.8★
            </text>

            <g clipPath="url(#qbCard2)">
              <rect x="140" y="262" width="68" height="76" fill="#ffffff" />
              <rect x="140" y="262" width="68" height="42" fill="#FFD9B8" />
              <circle cx="174" cy="283" r="12" fill="#FFB77A" />
              <circle cx="174" cy="283" r="5" fill="#D98C3F" />
            </g>
            <rect
              x="140"
              y="262"
              width="68"
              height="76"
              rx="12"
              fill="none"
              stroke="#F0E9DE"
              strokeWidth="1"
            />
            <text x="146" y="314" fontSize="5.8" fontWeight="700" fill="#2B2B2B">
              Wintermelon
            </text>
            <text x="146" y="325" fontSize="6" fontWeight="700" fill="#FF7A00">
              ₱99
            </text>
            <text x="188" y="325" fontSize="4.8" fill="#A9A196">
              4.7★
            </text>

            <rect x="72" y="348" width="128" height="26" rx="13" fill="#241F19" />
            <circle cx="96" cy="361" r="3.6" fill="#FF7A00" />
            <circle cx="128" cy="361" r="3.6" fill="#ffffff" opacity="0.32" />
            <circle cx="160" cy="361" r="3.6" fill="#ffffff" opacity="0.32" />
            <circle cx="188" cy="361" r="3.6" fill="#ffffff" opacity="0.32" />
          </g>
          <rect
            x="52"
            y="30"
            width="168"
            height="350"
            rx="18"
            fill="none"
            stroke="#E2DBD0"
            strokeWidth="1.5"
          />
        </g>

        {/* Phone 2 — Cart */}
        <g transform="translate(0, 12)">
          <rect x="256" y="18" width="168" height="350" rx="18" fill="#ffffff" />
          <g clipPath="url(#qbPhone2)">
            <rect x="323" y="27" width="34" height="7" rx="3.5" fill="#EDE6DC" />
            <text x="268" y="46" fontSize="6.5" fontWeight="700" fill="#2B2B2B">
              9:41
            </text>
            <rect x="396" y="41" width="2.5" height="5" rx="1" fill="#2B2B2B" />
            <rect x="400" y="39" width="2.5" height="7" rx="1" fill="#2B2B2B" />
            <rect x="404" y="37" width="2.5" height="9" rx="1" fill="#2B2B2B" />
            <rect
              x="409"
              y="38"
              width="9"
              height="6"
              rx="2"
              fill="none"
              stroke="#2B2B2B"
              strokeWidth="1"
            />

            <path
              d="M274 64 l-6 6 l6 6"
              fill="none"
              stroke="#2B2B2B"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="286" y="76" fontSize="12" fontWeight="700" fill="#2B2B2B">
              Your Cart
            </text>
            <text x="412" y="76" fontSize="6" fill="#A9A196" textAnchor="end">
              3 items
            </text>

            <rect x="268" y="92" width="38" height="38" rx="9" fill="#FFE8D2" />
            <circle cx="287" cy="111" r="8" fill="#FFC58A" />
            <text x="314" y="106" fontSize="6.2" fontWeight="700" fill="#2B2B2B">
              Beef Burger
            </text>
            <text x="314" y="117" fontSize="5.4" fill="#A9A196">
              x1 · Regular
            </text>
            <text x="412" y="111" fontSize="6.2" fontWeight="700" fill="#2B2B2B" textAnchor="end">
              ₱89
            </text>

            <rect x="268" y="138" width="38" height="38" rx="9" fill="#FFD9B8" />
            <circle cx="287" cy="157" r="8" fill="#FFB77A" />
            <text x="314" y="152" fontSize="6.2" fontWeight="700" fill="#2B2B2B">
              Wintermelon
            </text>
            <text x="314" y="163" fontSize="5.4" fill="#A9A196">
              x1 · Large
            </text>
            <text x="412" y="157" fontSize="6.2" fontWeight="700" fill="#2B2B2B" textAnchor="end">
              ₱99
            </text>

            <rect x="268" y="184" width="38" height="38" rx="9" fill="#FFE8D2" />
            <circle cx="287" cy="203" r="8" fill="#E89A4F" />
            <text x="314" y="198" fontSize="6.2" fontWeight="700" fill="#2B2B2B">
              Fries
            </text>
            <text x="314" y="209" fontSize="5.4" fill="#A9A196">
              x2 · Regular
            </text>
            <text x="412" y="203" fontSize="6.2" fontWeight="700" fill="#2B2B2B" textAnchor="end">
              ₱70
            </text>

            <line
              x1="268"
              y1="234"
              x2="412"
              y2="234"
              stroke="#EDE6DC"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x="268" y="252" fontSize="6" fill="#8A8A8A">
              Subtotal
            </text>
            <text x="412" y="252" fontSize="6" fill="#2B2B2B" textAnchor="end">
              ₱258
            </text>
            <text x="268" y="268" fontSize="6" fill="#8A8A8A">
              Delivery
            </text>
            <text x="412" y="268" fontSize="6" fill="#2B2B2B" textAnchor="end">
              ₱39
            </text>
            <line x1="268" y1="280" x2="412" y2="280" stroke="#EDE6DC" strokeWidth="1" />
            <text x="268" y="300" fontSize="8" fontWeight="700" fill="#2B2B2B">
              Total
            </text>
            <text x="412" y="300" fontSize="11" fontWeight="700" fill="#FF7A00" textAnchor="end">
              ₱297
            </text>

            <rect x="268" y="314" width="144" height="30" rx="15" fill="#FF7A00" />
            <text x="340" y="333" fontSize="8" fontWeight="700" fill="#ffffff" textAnchor="middle">
              Checkout
            </text>
            <text x="340" y="356" fontSize="4.8" fill="#A9A196" textAnchor="middle">
              GCash · Cash on delivery
            </text>
          </g>
          <rect
            x="256"
            y="18"
            width="168"
            height="350"
            rx="18"
            fill="none"
            stroke="#E2DBD0"
            strokeWidth="1.5"
          />
        </g>

        {/* Phone 3 — Order tracking */}
        <g transform="translate(0, 12)">
          <rect x="460" y="30" width="168" height="350" rx="18" fill="#ffffff" />
          <g clipPath="url(#qbPhone3)">
            <rect x="527" y="39" width="34" height="7" rx="3.5" fill="#EDE6DC" />
            <text x="472" y="58" fontSize="6.5" fontWeight="700" fill="#2B2B2B">
              9:41
            </text>
            <rect x="600" y="53" width="2.5" height="5" rx="1" fill="#2B2B2B" />
            <rect x="604" y="51" width="2.5" height="7" rx="1" fill="#2B2B2B" />
            <rect x="608" y="49" width="2.5" height="9" rx="1" fill="#2B2B2B" />
            <rect
              x="613"
              y="50"
              width="9"
              height="6"
              rx="2"
              fill="none"
              stroke="#2B2B2B"
              strokeWidth="1"
            />

            <text x="472" y="84" fontSize="11" fontWeight="700" fill="#2B2B2B">
              Order #1042
            </text>
            <circle cx="475" cy="93" r="2.4" fill="#2F7D4F" />
            <text x="481" y="95.5" fontSize="5.8" fill="#2F7D4F">
              Arriving in 12 min
            </text>

            <g clipPath="url(#qbMap)">
              <rect x="472" y="104" width="136" height="116" fill="#EDF3ED" />
              <line x1="452" y1="176" x2="628" y2="136" stroke="#ffffff" strokeWidth="6" />
              <line x1="498" y1="96" x2="532" y2="228" stroke="#ffffff" strokeWidth="5" />
              <line x1="580" y1="96" x2="566" y2="228" stroke="#ffffff" strokeWidth="4" />
              <path
                d="M490 200 L540 168 L592 132"
                fill="none"
                stroke="#FF7A00"
                strokeWidth="2.4"
                strokeDasharray="5 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="490" cy="200" r="4.5" fill="#2F7D4F" />
              <circle cx="490" cy="200" r="1.8" fill="#ffffff" />
              <circle cx="592" cy="132" r="7" fill="#FF7A00" />
              <circle cx="592" cy="132" r="2.6" fill="#ffffff" />
            </g>
            <rect
              x="472"
              y="104"
              width="136"
              height="116"
              rx="12"
              fill="none"
              stroke="#E2EBE2"
              strokeWidth="1"
            />

            <circle cx="486" cy="246" r="6" fill="#FF7A00" />
            <circle cx="538" cy="246" r="6" fill="#FF7A00" />
            <circle cx="590" cy="246" r="6" fill="#E7E0D6" />
            <line x1="492" y1="246" x2="532" y2="246" stroke="#FF7A00" strokeWidth="2" />
            <line x1="544" y1="246" x2="584" y2="246" stroke="#E7E0D6" strokeWidth="2" />
            <text x="486" y="262" fontSize="4.6" fill="#6B6259" textAnchor="middle">
              Confirmed
            </text>
            <text x="538" y="262" fontSize="4.6" fill="#6B6259" textAnchor="middle">
              Preparing
            </text>
            <text x="590" y="262" fontSize="4.6" fill="#A9A196" textAnchor="middle">
              On the way
            </text>

            <rect x="472" y="278" width="136" height="58" rx="12" fill="#241F19" />
            <text x="484" y="298" fontSize="6.4" fontWeight="700" fill="#ffffff">
              Rider on the way
            </text>
            <text x="484" y="310" fontSize="4.8" fill="#B3A89A">
              Miguel · Honda Click
            </text>
            <circle cx="590" cy="302" r="12" fill="#FF7A00" />
            <text x="590" y="306" fontSize="8.5" fontWeight="700" fill="#ffffff" textAnchor="middle">
              M
            </text>
            <rect x="484" y="316" width="58" height="14" rx="7" fill="#FF7A00" />
            <text x="513" y="326" fontSize="5" fontWeight="600" fill="#ffffff" textAnchor="middle">
              Message
            </text>
          </g>
          <rect
            x="460"
            y="30"
            width="168"
            height="350"
            rx="18"
            fill="none"
            stroke="#E2DBD0"
            strokeWidth="1.5"
          />
        </g>
      </g>
    </svg>
  );
}
