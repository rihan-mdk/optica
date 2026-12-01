// Luxury optical store model silhouette wearing architectural glasses
// Formatted at 1072 x 1336 to fit Elias hero composition perfectly
export const OPTICA_PORTRAIT_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1072 1336" width="1072" height="1336">
  <defs>
    <linearGradient id="skin" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f5e6d8" />
      <stop offset="60%" stop-color="#dfcaa7" />
      <stop offset="100%" stop-color="#bc9c7e" />
    </linearGradient>
    <linearGradient id="hair" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1e1814" />
      <stop offset="100%" stop-color="#0d0b09" />
    </linearGradient>
    <linearGradient id="coat" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a2420" />
      <stop offset="40%" stop-color="#181412" />
      <stop offset="100%" stop-color="#0f0c0b" />
    </linearGradient>
    <linearGradient id="lens" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="rgba(255, 72, 41, 0.25)" />
      <stop offset="60%" stop-color="rgba(246, 244, 240, 0.45)" />
      <stop offset="100%" stop-color="rgba(82, 151, 171, 0.35)" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff7457" />
      <stop offset="50%" stop-color="#ff4829" />
      <stop offset="100%" stop-color="#b83018" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="16" stdDeviation="24" flood-color="#171412" flood-opacity="0.35"/>
    </filter>
  </defs>

  <g filter="url(#shadow)">
    <!-- Shoulders & Trench Coat -->
    <path d="M120 1336 C140 1020, 240 880, 390 820 C420 860, 480 890, 536 890 C592 890, 652 860, 682 820 C832 880, 932 1020, 952 1336 Z" fill="url(#coat)" />
    
    <!-- Coat Lapels and Structured Tailoring -->
    <path d="M390 820 L490 1020 L420 1336 L300 1336 Z" fill="#201a16" />
    <path d="M682 820 L582 1020 L652 1336 L772 1336 Z" fill="#201a16" />
    <path d="M490 1020 L536 1220 L582 1020 L536 960 Z" fill="#14110f" />
    <!-- White Minimalist Turtleneck Collar -->
    <path d="M480 740 C480 740, 490 860, 536 860 C582 860, 592 740, 592 740 Z" fill="#f4eee4" />
    <path d="M472 730 C472 680, 490 640, 536 640 C582 640, 600 680, 600 730 L600 750 C600 750, 570 765, 536 765 C502 765, 472 750, 472 750 Z" fill="#ded4c3" />

    <!-- Neck & Jawline -->
    <path d="M484 520 L484 710 C484 710, 510 740, 536 740 C562 740, 588 710, 588 710 L588 520 Z" fill="url(#skin)" opacity="0.9" />

    <!-- Head & Face Contour -->
    <path d="M400 420 C400 230, 430 140, 536 140 C642 140, 672 230, 672 420 C672 580, 610 650, 536 650 C462 650, 400 580, 400 420 Z" fill="url(#skin)" />

    <!-- Sculptural Architectural Hair -->
    <path d="M380 390 C360 210, 410 80, 536 80 C662 80, 712 210, 692 390 C676 340, 650 250, 600 220 C540 180, 480 190, 440 220 C410 250, 390 320, 380 390 Z" fill="url(#hair)" />
    <!-- Left Hair Sideburn / Wave -->
    <path d="M380 390 C380 460, 396 500, 406 500 C406 430, 394 370, 380 390 Z" fill="url(#hair)" />
    <!-- Right Hair Sideburn -->
    <path d="M692 390 C692 460, 676 500, 666 500 C666 430, 678 370, 692 390 Z" fill="url(#hair)" />

    <!-- Refined Facial Features: Lips & Nose Shadow -->
    <path d="M532 460 L540 460 L544 485 L528 485 Z" fill="#9e7b64" opacity="0.6"/>
    <path d="M515 530 C525 522, 547 522, 557 530 C547 536, 525 536, 515 530 Z" fill="#b06c59" />
    <path d="M520 534 C528 544, 544 544, 552 534 Z" fill="#8c4b3a" />

    <!-- EARS -->
    <path d="M394 390 C382 390, 380 450, 398 465 Z" fill="#dfcaa7" />
    <path d="M678 390 C690 390, 692 450, 674 465 Z" fill="#dfcaa7" />

    <!-- OPTICA SIGNATURE EYEWEAR (Geometric Hexagonal Titanium) -->
    <!-- Left Lens Rim & Lens Glass -->
    <polygon points="418,360 472,342 516,368 516,428 468,452 422,434" fill="url(#lens)" stroke="url(#gold)" stroke-width="9" stroke-linejoin="round"/>
    <!-- Left Lens Glare Accent -->
    <path d="M432 370 L466 354 L448 424 L432 414 Z" fill="#ffffff" opacity="0.32" />

    <!-- Right Lens Rim & Lens Glass -->
    <polygon points="556,368 600,342 654,360 650,434 604,452 556,428" fill="url(#lens)" stroke="url(#gold)" stroke-width="9" stroke-linejoin="round"/>
    <!-- Right Lens Glare Accent -->
    <path d="M570 370 L604 354 L586 424 L570 414 Z" fill="#ffffff" opacity="0.32" />

    <!-- Monoblock Titanium Bridge -->
    <path d="M516 386 C528 376, 544 376, 556 386" fill="none" stroke="url(#gold)" stroke-width="8" stroke-linecap="round"/>
    <!-- Upper Brow Accent Wire -->
    <path d="M512 368 C528 358, 544 358, 560 368" fill="none" stroke="#171412" stroke-width="4" stroke-linecap="round"/>

    <!-- Left Temple Arm to Ear -->
    <path d="M418 378 L386 392" fill="none" stroke="url(#gold)" stroke-width="7" stroke-linecap="round"/>
    <!-- Right Temple Arm to Ear -->
    <path d="M654 378 L686 392" fill="none" stroke="url(#gold)" stroke-width="7" stroke-linecap="round"/>

    <!-- Eyes Behind Glass -->
    <!-- Left Eye -->
    <ellipse cx="467" cy="397" rx="16" ry="7" fill="#201a16" />
    <circle cx="467" cy="397" r="4.5" fill="#0a0a0a" />
    <circle cx="468" cy="395" r="1.5" fill="#ffffff" />
    <!-- Right Eye -->
    <ellipse cx="605" cy="397" rx="16" ry="7" fill="#201a16" />
    <circle cx="605" cy="397" r="4.5" fill="#0a0a0a" />
    <circle cx="606" cy="395" r="1.5" fill="#ffffff" />

    <!-- Refined Eyebrows -->
    <path d="M430 342 C450 332, 480 334, 498 348" fill="none" stroke="#1e1814" stroke-width="5" stroke-linecap="round"/>
    <path d="M574 348 C592 334, 622 332, 642 342" fill="none" stroke="#1e1814" stroke-width="5" stroke-linecap="round"/>
  </g>
</svg>
`)}`
