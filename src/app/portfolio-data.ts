import { Injectable } from '@angular/core';

export interface HeroShowcaseItem {
  id: 'wallet' | 'ekyc' | 'opensource' | 'multiplatform';
  tabVi: string;
  tabEn: string;
  eyebrowVi: string;
  eyebrowEn: string;
  titleVi: string;
  titleEn: string;
  metricPrimary: string;
  metricSubVi: string;
  metricSubEn: string;
  companyOrScope: string;
  period: string;
  detailVi: string;
  detailEn: string;
  techLine: string;
}

export interface SubProject {
  id: string;
  name: string;
  badge?: string;
  featured?: boolean;
  period: string;
  stack: string;
  highlightsVi: string[];
  highlightsEn: string[];
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  periodVi: string;
  periodEn: string;
  stack?: string;
  summaryVi: string[];
  summaryEn: string[];
  subProjects?: SubProject[];
}

export interface SelectedProject {
  id: string;
  category: 'flutter' | 'ai-personal';
  featured?: boolean;
  visualTheme: 'game' | 'multiplatform' | 'realtime' | 'video';
  name: string;
  subtitleVi?: string;
  subtitleEn?: string;
  badge?: string;
  periodVi: string;
  periodEn: string;
  stack: string;
  liveUrl?: string;
  liveLabel?: string;
  highlightsVi: string[];
  highlightsEn: string[];
}

export interface SkillGroup {
  id: string;
  titleVi: string;
  titleEn: string;
  items: string[];
}

export interface PubPackage {
  id: string;
  name: string;
  pubPoints: string;
  downloadsVi?: string;
  downloadsEn?: string;
  descriptionVi: string;
  descriptionEn: string;
  pubDevUrl: string;
  githubUrl: string;
  installCommand: string;
  capabilities: string[];
}

export interface MonorepoLayer {
  name: string;
  roleVi: string;
  roleEn: string;
  path: string;
  detailsVi: string;
  detailsEn: string;
  packages: string[];
}

export interface MonorepoTool {
  name: string;
  command: string;
  descVi: string;
  descEn: string;
  scope: string;
}

export interface MonorepoArchitecture {
  name: string;
  githubUrl: string;
  taglineVi: string;
  taglineEn: string;
  layers: MonorepoLayer[];
  tools: MonorepoTool[];
  structureTree: string;
}

export interface OpenSourceContribution {
  id: string;
  repository: string;
  scope: string;
  prSummaryVi: string;
  prSummaryEn: string;
  descriptionVi: string;
  descriptionEn: string;
  url: string;
}

export interface EducationItem {
  degreeVi: string;
  degreeEn: string;
  institutionVi: string;
  institutionEn: string;
  period: string;
}

@Injectable({
  providedIn: 'root',
})
export class PortfolioData {
  readonly profile = {
    name: 'Cao Gia Hiếu',
    handle: 'CaoGiaHieu-dev',
    role: 'Mobile Developer',
    avatarUrl: '/assets/avatar.jpg',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
    email: 'caogiahieu99@gmail.com',
    github: 'https://github.com/CaoGiaHieu-dev',
    facebook: 'https://www.facebook.com/hieu.shjn/',
    cvUrl: '/assets/aistudio/CV_-_Cao_Gia_Hieu_-_Mobile_Developer_2c7a84f1.pdf',
  };

  // Interactive visual highlights strictly derived from real facts in the CV PDF
  readonly heroShowcase: HeroShowcaseItem[] = [
    {
      id: 'wallet',
      tabVi: 'Hiệu năng Ví',
      tabEn: 'Wallet Perf',
      eyebrowVi: 'NextSoft Limited · 04/2026 – Hiện tại',
      eyebrowEn: 'NextSoft Limited · 04/2026 – Present',
      titleVi: 'Tối ưu tốc độ tải dữ liệu ví điện tử',
      titleEn: 'Wallet Data Loading Optimization',
      metricPrimary: '>10s → ~3s',
      metricSubVi: 'Giảm ~70% thời gian khởi động & tải danh mục tài sản',
      metricSubEn: '~70% reduction in startup & portfolio load latency',
      companyOrScope: 'NextSoft Limited',
      period: '04/2026 – Present',
      detailVi: 'Hỗ trợ tái cấu trúc module ví (core/component-first), cầu nối token đa chuỗi & swap native-chain qua Li.Fi (EVM, TRON, TBC) cùng thanh toán QR crypto (AEON Pay).',
      detailEn: 'Supporting core/component-first wallet restructuring, cross-chain token bridging & native-chain swaps (Li.Fi across EVM, TRON, TBC), and crypto QR payments (AEON Pay).',
      techLine: 'Flutter · Dart · BLoC · Li.Fi Protocol · AEON Pay',
    },
    {
      id: 'ekyc',
      tabVi: 'Banking eKYC',
      tabEn: 'Banking eKYC',
      eyebrowVi: 'GMO-Z.com RUNSYSTEM · Core In-House SDK',
      eyebrowEn: 'GMO-Z.com RUNSYSTEM · Core In-House SDK',
      titleVi: 'Triển khai eKYC SDK cho Ngân hàng Việt Nam',
      titleEn: 'Production Banking eKYC SDK',
      metricPrimary: 'PGBank · Bac A Bank',
      metricSubVi: 'OCR giấy tờ, đọc chip NFC & Google ML Kit Liveness Detection',
      metricSubEn: 'Document OCR, NFC chip reading & real-time facial Liveness',
      companyOrScope: 'eKYC System',
      period: '06/2021 – 04/2026',
      detailVi: 'Phát triển và duy trì liên tục bộ Core eKYC SDK, kết nối thư viện native Android/iOS qua Method Channels và tích hợp trực tiếp vào ứng dụng ngân hàng & doanh nghiệp.',
      detailEn: 'Continuously built and maintained the core eKYC SDK bridging native Android/iOS libraries via Method Channels for production Vietnamese banking apps.',
      techLine: 'Flutter · Google ML Kit · Native Android/iOS SDK · NFC',
    },
    {
      id: 'opensource',
      tabVi: 'Open Source',
      tabEn: 'Open Source',
      eyebrowVi: 'pub.dev & Google flutter/packages',
      eyebrowEn: 'pub.dev & Google flutter/packages',
      titleVi: 'Tác giả Pub.dev & Contributor cho Google Flutter',
      titleEn: 'Pub.dev Author & Upstream Contributor',
      metricPrimary: '160/160 pts',
      metricSubVi: '1.9k+ lượt tải/tháng trên http_security_pinning · 3 PRs merged vào flutter/packages',
      metricSubEn: '1.9k+ monthly downloads on http_security_pinning · 3 merged PRs in flutter/packages',
      companyOrScope: 'Author & Maintainer',
      period: 'pub.dev · GitHub',
      detailVi: 'Tác giả http_security_pinning, dynamic_logger và bản mẫu flutter-monorepo-codebase 6 nền tảng; đóng góp PRs đã merge vào go_router_builder và l10n_mapper.',
      detailEn: 'Author of http_security_pinning, dynamic_logger, and flutter-monorepo-codebase; merged upstream PRs into go_router_builder and kwado-tech/l10n_mapper.',
      techLine: 'TLS SPKI SHA-256 · Ed25519 Web/WASM · Dart Pub Workspaces',
    },
    {
      id: 'multiplatform',
      tabVi: '4 Nền tảng',
      tabEn: '4-Platform',
      eyebrowVi: 'Sayyo · Hệ sinh thái tuyển dụng',
      eyebrowEn: 'Sayyo · Recruitment Ecosystem',
      titleVi: 'Kiến trúc thuần Flutter cho 4 nền tảng',
      titleEn: 'Pure Flutter Across 4 Platforms',
      metricPrimary: '90%+ Shared',
      metricSubVi: 'Dùng chung mã nguồn trên iOS, Android, Web & Desktop kèm offline-first',
      metricSubEn: 'Shared codebase across iOS, Android, Web & Desktop with offline-first',
      companyOrScope: 'Sayyo',
      period: '04/2024 – 03/2026',
      detailVi: 'Kiến trúc hai ứng dụng Ứng viên & Nhà tuyển dụng bằng Clean Architecture, quản lý build flavors, đa môi trường và phát hành App Store / Google Play.',
      detailEn: 'Architected Job Seeker & Recruiter apps in pure Flutter with Clean Architecture, multi-environment flavors, and App Store / Google Play compliance.',
      techLine: 'Flutter (iOS, Android, Web, Desktop) · Dart · Clean Architecture',
    },
  ];

  // Exact 6 skill rows from CV PDF
  readonly skillGroups: SkillGroup[] = [
    {
      id: 'mobile-core',
      titleVi: 'Mobile & Core',
      titleEn: 'Mobile & Core',
      items: ['Flutter', 'Dart', 'Cross-Platform (iOS, Android, Web, Desktop)', 'SDK & Plugin Development'],
    },
    {
      id: 'state-arch',
      titleVi: 'State & Architecture',
      titleEn: 'State & Architecture',
      items: [
        'BLoC',
        'Provider',
        'GetX',
        'Clean Architecture',
        'Modular / Micro-App Architecture',
        'Monorepo (Pub Workspaces)',
        'Offline-First',
      ],
    },
    {
      id: 'ai-dev',
      titleVi: 'AI-Assisted Dev',
      titleEn: 'AI-Assisted Dev',
      items: ['AI Coding Agents', 'Vibe Coding / Rapid Prototyping', 'Spec & Workflow-Driven Development'],
    },
    {
      id: 'stack-knowledge',
      titleVi: 'Stack Knowledge',
      titleEn: 'Stack Knowledge',
      items: ['TLS/SPKI Certificate Pinning', 'eKYC (OCR & Liveness Detection)', 'RESTful API', 'WebSocket'],
    },
    {
      id: 'native-cicd',
      titleVi: 'Knowledge (Native & CI/CD)',
      titleEn: 'Knowledge (Native & CI/CD)',
      items: [
        'Add-to-App (Android/iOS, FlutterEngine Caching, Method Channels)',
        'Google ML Kit',
        'OpenCV',
        'NFC',
        'Google Cast',
        'Agora',
        'PubNub',
        'Git/GitHub',
        'GitHub Actions',
        'Fastlane',
        'Firebase',
        'App Store & Play Store Release',
      ],
    },
    {
      id: 'web-backend',
      titleVi: 'Knowledge (Web & Backend)',
      titleEn: 'Knowledge (Web & Backend)',
      items: ['Vue.js', 'JavaScript', 'PHP (Laravel, CakePHP)'],
    },
  ];

  // Exact Work Experience from CV PDF — ALL sub-projects rendered visibly
  readonly experiences: WorkExperience[] = [
    {
      id: 'nextsoft',
      company: 'NextSoft Limited',
      role: 'Flutter Developer',
      periodVi: '04/2026 – Hiện tại',
      periodEn: '04/2026 – Present',
      stack: 'Flutter, Dart, BLoC, Li.Fi Protocol, AEON Pay',
      summaryVi: [
        'Tối ưu hiệu năng tải dữ liệu ví điện tử từ >10 giây xuống ~3 giây (giảm ~70%), cải thiện rõ rệt thời gian khởi động và phản hồi danh mục tài sản.',
        'Hỗ trợ tái cấu trúc module ví (core/component-first), cầu nối token đa chuỗi và hoán đổi native-chain (Li.Fi trên EVM, TRON, TBC), cùng thanh toán mã QR crypto (AEON Pay).',
      ],
      summaryEn: [
        'Optimized wallet data loading performance from >10s down to ~3s (~70% reduction), significantly improving startup and portfolio responsiveness.',
        'Support wallet module restructuring (core/component-first), cross-chain token bridging and native-chain swaps (Li.Fi across EVM, TRON, TBC), and crypto QR-code payments (AEON Pay).',
      ],
    },
    {
      id: 'gmo-runsystem',
      company: 'GMO-Z.com RUNSYSTEM',
      role: 'Flutter Developer',
      periodVi: '06/2021 – 04/2026',
      periodEn: '06/2021 – 04/2026',
      summaryVi: [
        'Thiết kế các bộ SDK nội bộ, UI framework tái sử dụng và core codebase từ đầu; tư vấn trực tiếp với khách hàng quốc tế về kiến trúc và giải pháp kỹ thuật.',
        'Xây dựng quy trình CI/CD tự động (Fastlane, GitHub Actions, CLI scripts), hướng dẫn kỹ sư mới (mentor) và thực hiện code review định kỳ để đảm bảo chất lượng mã nguồn.',
      ],
      summaryEn: [
        'Designed internal SDKs, reusable UI frameworks, and core codebases from scratch; consulted directly with international clients on architecture and technical solutions.',
        'Built automated CI/CD pipelines (Fastlane, GitHub Actions, CLI scripts), mentored junior engineers, and conducted regular code reviews to uphold code quality.',
      ],
      subProjects: [
        {
          id: 'ekyc-sdk',
          name: 'eKYC System',
          badge: 'Core In-House SDK',
          featured: true,
          period: '06/2021 – 04/2026',
          stack: 'Flutter, Google ML Kit, Native Android/iOS SDK, Method Channels, NFC',
          highlightsVi: [
            'Liên tục phát triển và bảo trì bộ core eKYC SDK song song với các dự án khách hàng, kết nối thư viện native Android/iOS cho OCR giấy tờ, đọc chip NFC và xác thực thực thể khuôn mặt thời gian thực bằng Google ML Kit.',
            'Tích hợp và bàn giao SDK vào các ứng dụng ngân hàng và doanh nghiệp trên môi trường production tại Việt Nam, bao gồm PGBank, Bac A Bank và các dịch vụ eKYC bên thứ ba.',
          ],
          highlightsEn: [
            'Continuously developed and maintained the core eKYC SDK alongside client projects, bridging native Android/iOS libraries for document OCR, NFC chip reading, and Google ML Kit real-time facial Liveness Detection.',
            'Embedded and delivered the SDK into production Vietnamese banking and enterprise apps, including PGBank, Bac A Bank, and third-party eKYC services.',
          ],
        },
        {
          id: 'sport-news',
          name: 'Sport News',
          period: '12/2025 – 04/2026',
          stack: 'Flutter, Google Cast',
          highlightsVi: [
            'Bảo trì ứng dụng di động và xây dựng tính năng phát trực tuyến video lên Smart TV qua Google Cast, bao gồm bản sửa lỗi upstream đã được merge vào flutter_google_cast.',
          ],
          highlightsEn: [
            'Maintained the mobile app and built Google Cast video streaming to smart TVs, including an upstream fix merged into flutter_google_cast.',
          ],
        },
        {
          id: 'cansuke',
          name: 'Cansuke',
          period: '06/2025 – 11/2025',
          stack: 'Flutter (Add-to-App), Micro-Apps, Native Android/iOS, Method Channels',
          highlightsVi: [
            'Chuyển đổi ứng dụng native cũ sang Flutter, tách rời các tính năng thành micro-apps mở rộng được với xác thực thống nhất và chia sẻ dữ liệu hai chiều giữa host và module.',
            'Tối ưu bộ nhớ và hiệu năng khi thay đổi cấu hình thông qua FlutterEngine caching và xử lý xung đột bảo mật/phụ thuộc ở tầng native qua Method Channels.',
          ],
          highlightsEn: [
            'Migrated a legacy native app to Flutter, decoupling features into scalable micro-apps with unified authentication and bidirectional host-module data sharing.',
            'Optimized memory and performance across configuration changes via FlutterEngine caching and resolved native security/dependency conflicts via Method Channels.',
          ],
        },
        {
          id: 'zcom-ex',
          name: 'Z.COM EX (Crypto Exchange)',
          period: '02/2023 – 04/2024',
          stack: 'Flutter, BLoC, WebSocket, REST API, TradingView Charts',
          highlightsVi: [
            'Phụ trách và phát triển các module giao dịch crypto cốt lõi, bao gồm sổ lệnh (order book) thời gian thực và quản lý vị thế với cập nhật WebSocket dưới 1 giây.',
            'Tích hợp biểu đồ TradingView đa khung thời gian cùng các chỉ báo kỹ thuật phục vụ phân tích thị trường trực tiếp.',
          ],
          highlightsEn: [
            'Owned and developed core crypto trading modules, including real-time order books and position management with sub-second WebSocket updates.',
            'Integrated TradingView charts with multiple timeframes and technical indicators for live market analysis.',
          ],
        },
        {
          id: 'smart-ocr',
          name: 'SMART OCR',
          period: '06/2021 – 02/2022',
          stack: 'Flutter, OpenCV, GetX',
          highlightsVi: [
            'Xây dựng pipeline quét tài liệu và nhận diện vật thể bằng OpenCV kèm quản lý tệp cục bộ và luồng xuất PDF/văn bản.',
          ],
          highlightsEn: [
            'Built OpenCV document scanning and object detection pipelines with local file management and PDF/text export workflows.',
          ],
        },
        {
          id: 'additional-client',
          name: 'Additional Client Projects (Module CMS · CHIIKIPAY)',
          period: '2021 & 2024 – 2025',
          stack: 'Vue.js, PHP (Laravel, CakePHP) · Flutter, GetX, Google Maps',
          highlightsVi: [
            'Module CMS (10/2024 – 01/2025): Xây dựng kiến trúc CMS dạng module (Vue.js, Laravel, CakePHP) giúp mở rộng tính năng tinh gọn.',
            'CHIIKIPAY (08/2021 – 10/2021): Triển khai luồng thanh toán mã QR, xác thực bảo mật và gom cụm cửa hàng trên Google Maps.',
          ],
          highlightsEn: [
            'Module CMS (10/2024 – 01/2025): Built a modular CMS architecture (Vue.js, Laravel, CakePHP) for streamlined feature expansion.',
            'CHIIKIPAY (08/2021 – 10/2021): Implemented QR-code payment flows, secure authentication, and Google Maps merchant clustering.',
          ],
        },
      ],
    },
    {
      id: 'anflash',
      company: 'ANFLASH',
      role: 'PHP Developer',
      periodVi: '2020 – 2021',
      periodEn: '2020 – 2021',
      summaryVi: [
        'Phát triển kiến trúc backend thương mại điện tử và RESTful APIs bằng Laravel để phục vụ ứng dụng mobile và web.',
      ],
      summaryEn: [
        'Developed e-commerce backend architecture and RESTful APIs using Laravel to support mobile and web clients.',
      ],
    },
    {
      id: 'tien-phong',
      company: 'Tien Phong',
      role: 'C# Intern',
      periodVi: '2019 – 2020',
      periodEn: '2019 – 2020',
      summaryVi: [
        'Triển khai công cụ kiểm thử tự động (automated testing tool) bằng C#.',
      ],
      summaryEn: [
        'Implemented an automated testing tool using C#.',
      ],
    },
  ];

  // Exact Selected Freelance & Personal Projects from CV PDF
  readonly selectedProjects: SelectedProject[] = [
    {
      id: 'danh-tuong-tam-quoc',
      category: 'ai-personal',
      featured: true,
      visualTheme: 'game',
      name: 'Danh Tướng Tam Quốc',
      badge: 'Personal · AI Vibe Coding',
      periodVi: '2026 – Hiện tại',
      periodEn: '2026 – Present',
      stack: 'AI-Assisted Development (Vibe Coding), Browser Action Game · danhtuongtamquoc.com',
      liveUrl: 'https://danhtuongtamquoc.com',
      liveLabel: 'danhtuongtamquoc.com',
      highlightsVi: [
        'Độc lập xây dựng và phát hành game hành động vượt ải co-op Tam Quốc chạy trực tiếp trên trình duyệt (danhtuongtamquoc.com) từ đầu đến cuối bằng AI coding agents và quy trình prompt-driven tốc độ cao.',
      ],
      highlightsEn: [
        'Independently built and launched a live browser-based Three Kingdoms co-op action stage-clearing game (danhtuongtamquoc.com) end-to-end using AI coding agents and rapid prompt-driven workflows.',
      ],
    },
    {
      id: 'sayyo',
      category: 'flutter',
      featured: true,
      visualTheme: 'multiplatform',
      name: 'Sayyo (Multi-Platform Recruitment Platform)',
      periodVi: '04/2024 – 03/2026 (Hỗ trợ)',
      periodEn: '04/2024 – 03/2026 (Support)',
      stack: 'Flutter (iOS, Android, Web, Desktop), Dart, Clean Architecture',
      highlightsVi: [
        'Kiến trúc hệ sinh thái tuyển dụng 4 nền tảng (ứng dụng Ứng viên & Nhà tuyển dụng) thuần Flutter với hơn 90% mã nguồn dùng chung và bộ nhớ đệm offline-first.',
        'Quản lý build flavors, phát hành đa môi trường và tuân thủ App Store / Google Play xuyên suốt quá trình bàn giao (03/2026), tiếp tục hỗ trợ tính năng theo yêu cầu.',
      ],
      highlightsEn: [
        'Architected a 4-platform recruitment ecosystem (Job Seeker & Recruiter apps) in pure Flutter with 90%+ shared codebase and offline-first caching.',
        'Managed build flavors, multi-environment releases, and App Store / Google Play compliance through handover (03/2026), continuing with targeted feature support.',
      ],
    },
    {
      id: 'starcheckin',
      category: 'flutter',
      visualTheme: 'realtime',
      name: 'StarCheckin',
      periodVi: '12/2024 – 04/2025',
      periodEn: '12/2024 – 04/2025',
      stack: 'Flutter, Agora, Firebase',
      highlightsVi: [
        'Thực hiện chuyển đổi toàn bộ dự án lên phiên bản Flutter SDK mới nhất, triển khai hỗ trợ đa cửa sổ (multi-window), xác thực SSO và chat thời gian thực bằng Agora.',
      ],
      highlightsEn: [
        'Executed full migration to the latest Flutter SDK and implemented multi-window support, SSO authentication, and Agora real-time chat.',
      ],
    },
    {
      id: 'vision20',
      category: 'flutter',
      visualTheme: 'video',
      name: 'VISION20',
      periodVi: '06/2022 – 12/2022',
      periodEn: '06/2022 – 12/2022',
      stack: 'Flutter, GetX, Agora, PubNub',
      highlightsVi: [
        'Phát triển tính năng nhắn tin và gọi video thời gian thực qua SDK Agora và PubNub, tích hợp cổng thanh toán web và tinh chỉnh độ ổn định truyền tải media trên nhiều điều kiện mạng.',
      ],
      highlightsEn: [
        'Developed real-time chat and video calling via Agora and PubNub SDKs, integrated web payment gateways, and tuned media reliability across network conditions.',
      ],
    },
  ];

  // Exact Published Packages from CV PDF (Zero hallucinated version numbers or fake API snippets)
  readonly publishedPackages: PubPackage[] = [
    {
      id: 'http-security-pinning',
      name: 'http_security_pinning',
      pubPoints: '160/160 pub points',
      downloadsVi: '1.9k+ lượt tải/tháng',
      downloadsEn: '1.9k+ monthly downloads',
      descriptionVi:
        'Flutter/Dart HttpClient bảo mật mặc định (secure-by-default) hỗ trợ ghim chứng chỉ TLS SPKI SHA-256 (dio/http), iOS Swift Package Manager (SPM) và xác thực payload Ed25519 cho Web/WASM.',
      descriptionEn:
        'Secure-by-default Flutter/Dart HttpClient with TLS SPKI SHA-256 certificate pinning (dio/http), iOS SPM support, and Ed25519 payload verification for Web/WASM.',
      pubDevUrl: 'https://pub.dev/packages/http_security_pinning',
      githubUrl: 'https://github.com/CaoGiaHieu-dev/http_security_pinning',
      installCommand: 'flutter pub add http_security_pinning',
      capabilities: ['TLS SPKI SHA-256 Pinning', 'dio & http', 'iOS SPM Support', 'Ed25519 Web/WASM'],
    },
    {
      id: 'dynamic-logger',
      name: 'dynamic_logger',
      pubPoints: '160/160 pub points',
      descriptionVi:
        'Thư viện ghi log có cấu trúc siêu nhẹ cho Dart/Flutter với định dạng mức độ nghiêm trọng bằng màu ANSI, kiểm soát cắt gọn (truncation controls) và đặt lại trạng thái cô lập cho unit test.',
      descriptionEn:
        'Lightweight structured logger for Dart/Flutter with ANSI severity formatting, truncation controls, and test-isolated state reset.',
      pubDevUrl: 'https://pub.dev/packages/dynamic_logger',
      githubUrl: 'https://github.com/CaoGiaHieu-dev/dynamic_logger',
      installCommand: 'flutter pub add dynamic_logger',
      capabilities: ['Structured Logging', 'ANSI Severity', 'Truncation Controls', 'Test-Isolated Reset'],
    },
  ];

  // Verified 6-platform flutter-monorepo-codebase
  readonly monorepoArchitecture: MonorepoArchitecture = {
    name: 'flutter-monorepo-codebase',
    githubUrl: 'https://github.com/CaoGiaHieu-dev/flutter-monorepo-codebase',
    taglineVi:
      'Bản mẫu Flutter Monorepo Clean Architecture 6 nền tảng sẵn sàng production, xây dựng với Dart Pub Workspaces và Dependency Injection.',
    taglineEn:
      'Production-ready 6-platform Clean Architecture Flutter Monorepo template built with Dart Pub Workspaces and Dependency Injection.',
    layers: [
      {
        name: 'Host App Shell',
        path: 'app/',
        roleVi: 'Vỏ ứng dụng chính, lắp ráp và khởi động hệ thống',
        roleEn: 'Main application shell assembling & bootstrapping the app',
        detailsVi:
          'Entrypoint (main.dart), vòng đời khởi động (main_scope.dart), cấu hình Flavors (dev, staging, prod), trung tâm đăng ký DI (injection.dart) và định tuyến GoRouter.',
        detailsEn:
          'Entrypoint (main.dart), boot lifecycle (main_scope.dart), multi-flavor configs (dev, staging, prod), central DI registration (injection.dart), and GoRouter assembly.',
        packages: ['app/lib/config', 'app/lib/di', 'app/lib/presentation/navigation', 'app/lib/presentation/providers'],
      },
      {
        name: 'Feature Presentation',
        path: 'packages/features/*',
        roleVi: 'Các micro-packages tính năng độc lập giao tiếp qua Domain UseCases',
        roleEn: 'Independent feature micro-packages communicating via Domain UseCases',
        detailsVi:
          'Mỗi tính năng đóng gói độc lập gồm UI screens, ViewModel/Cubit (hỗ trợ cả MVVM + Provider và BLoC) cùng điều phối luồng nội bộ.',
        detailsEn:
          'Each feature is isolated into its own micro-package with UI screens, ViewModels/Cubits (dual MVVM + Provider & BLoC), and internal flow orchestration.',
        packages: ['splash', 'onboarding', 'auth', 'dashboard', 'home', 'settings'],
      },
      {
        name: 'Domain Layer',
        path: 'packages/domain/*',
        roleVi: 'Pure Dart — Tuyệt đối 0 phụ thuộc Flutter SDK',
        roleEn: 'Pure Dart — ZERO workspace or Flutter SDK dependencies',
        detailsVi:
          'Vòng lõi nghiệp vụ viết bằng Dart thuần, định nghĩa Result<T>, AppFailure, Entities, BaseUseCase và các abstract Repository contracts.',
        detailsEn:
          'Innermost business core in pure Dart defining Result<T>, AppFailure, BaseEntity, BaseUseCase, and abstract Repository contracts.',
        packages: ['domain_core', 'domain_auth', 'domain_language'],
      },
      {
        name: 'Data Layer',
        path: 'packages/data/*',
        roleVi: 'Tích hợp API, Drift SQLite và đa tầng Cache',
        roleEn: 'API integrations, Drift SQLite storage & multi-tier caching',
        detailsVi:
          'Hiện thực hóa các contract từ Domain, sở hữu SQLite CacheDatabase qua Drift DAO, Dio HTTP client và Retrofit API services.',
        detailsEn:
          'Implements Domain contracts, owning SQLite CacheDatabase via Drift DAOs, Dio HTTP client, and Retrofit API services.',
        packages: ['data_core', 'data_auth', 'data_language'],
      },
      {
        name: 'Core Infrastructure',
        path: 'packages/core/*',
        roleVi: '11 Micro-packages hạ tầng — Chỉ chứa cơ chế kỹ thuật',
        roleEn: '11 Infrastructure micro-packages — Mechanism only, no feature data',
        detailsVi:
          'Design tokens & l10n, BLoC/Provider state bases, DI contracts, network + SSL pinning, Drift database, responsive scaling, storage và UI kit dùng chung.',
        detailsEn:
          'Cross-cutting infrastructure: design tokens & l10n, BLoC/Provider state bases, DI contracts, network + SSL pinning, Drift database, responsive scaling, storage, and UI kit.',
        packages: [
          'core_base_ui',
          'bloc_state_management',
          'provider_state_management',
          'core_common',
          'core_database',
          'core_di',
          'core_network',
          'core_notifications',
          'core_responsive',
          'core_storage',
          'core_ui_kit',
        ],
      },
    ],
    tools: [
      {
        name: 'Android 16KB Page Size Check',
        command: 'dart tools/android_compliance/check.dart',
        descVi: 'Kiểm tra tính tương thích trang bộ nhớ 16KB cho Android 15+ trên Google Play.',
        descEn: 'Validates mandatory 16KB memory page size alignment for Android 15+ Google Play compliance.',
        scope: 'Android 15+',
      },
      {
        name: 'Automated AI Code Review',
        command: 'dart tools/code_review/code_review.dart --all',
        descVi: 'Kiểm tra tự động chất lượng mã nguồn, quy tắc kiến trúc và bảo mật bằng AI.',
        descEn: 'Automated architectural, quality, and security code review workflow.',
        scope: 'AI Tooling',
      },
      {
        name: 'CLI Module Generator',
        command: 'dart tools/module_generator/generate.dart [type] [name]',
        descVi: 'Sinh mã khung chuẩn Clean Architecture cho Feature, Domain, Data hoặc Core package mới.',
        descEn: 'Scaffolds new Feature, Domain, Data, or Core micro-packages adhering to Clean Architecture.',
        scope: 'Scaffolding',
      },
      {
        name: 'Version Catalog Sync',
        command: 'dart tools/dependency_sync.dart',
        descVi: 'Đồng bộ phiên bản thư viện toàn workspace từ pubspec_dependencies.yaml.',
        descEn: 'Synchronizes dependency versions across all packages from central pubspec_dependencies.yaml.',
        scope: 'Catalog',
      },
      {
        name: 'Workspace Setup Bootstrap',
        command: 'dart tools/workspace_setup/configure.dart',
        descVi: 'Thiết lập toàn workspace: pub get, build_runner và sinh mã đa ngôn ngữ l10n.',
        descEn: 'Cross-platform one-shot bootstrap: pub get, build_runner, and l10n codegen.',
        scope: 'Bootstrap',
      },
      {
        name: 'Outdated Package Audit',
        command: 'dart tools/check_outdated.dart',
        descVi: 'Quét toàn bộ micro-packages trong workspace để kiểm tra gói phụ thuộc lỗi thời.',
        descEn: 'Audits every micro-package in the workspace for outdated pub.dev dependencies.',
        scope: 'Audit',
      },
    ],
    structureTree: `flutter-monorepo-codebase/
├── .github/workflows/
│   └── fastlane.yml                  # CI GitHub Action running Fastlane
├── app/                              # Host Application Shell
│   ├── android/ & ios/               # Native platform runners
│   ├── lib/
│   │   ├── config/                   # Flavors: dev, staging, prod
│   │   ├── di/injection.dart         # Central DI registration hub
│   │   ├── presentation/
│   │   │   ├── navigation/           # GoRouter assembly + shell widgets
│   │   │   └── providers/            # AppProvider, DeeplinkProvider
│   │   ├── main.dart                 # Application entrypoint
│   │   └── main_scope.dart           # Boot Lifecycle (Splash → RootApp)
│   └── pubspec.yaml
├── packages/                         # Micro-packages Workspace
│   ├── core/                         # 11 Infrastructure micro-packages
│   │   ├── base_ui/                  # Theme, l10n, design tokens
│   │   ├── bloc_state_management/    # BaseBloc, BaseCubit, BlocViewState<T>
│   │   ├── provider_state_management/# BaseProvider, ViewStateModel
│   │   ├── common/                   # Enums, ErrorHandler, AppConfig
│   │   ├── database/                 # Drift SQLite opener & migrations
│   │   ├── di/                       # Cross-package DI contracts
│   │   ├── network/                  # Dio + Retrofit factory, SSL pinning
│   │   ├── notifications/            # Push Notification module
│   │   ├── responsive/               # Design-size responsive scaling
│   │   ├── storage/                  # StorageManager + StorageValue<T>
│   │   └── ui_kit/                   # Reusable cross-feature widgets
│   ├── domain/                       # Pure Dart business logic (0 deps)
│   │   ├── core/                     # Result<T>, AppFailure, BaseUseCase
│   │   ├── auth/                     # Auth Entities, UseCases, Contracts
│   │   └── language/                 # Multi-language Entities & UseCases
│   ├── data/                         # Repository & Storage implementations
│   │   ├── core/                     # IBaseRepository + CacheDatabase
│   │   ├── auth/                     # Models, DataSources, RepositoryImpl
│   │   └── language/                 # Multi-language RepositoryImpl
│   └── features/                     # Independent Feature packages
│       ├── splash/  onboarding/  auth/
│       └── dashboard/  home/  settings/
├── tools/                            # Developer CLI Suite
│   ├── android_compliance/           # 16KB Page Size check (Android 15+)
│   ├── code_review/                  # Automated AI code review
│   ├── module_generator/             # Micro-package generator CLI
│   ├── dependency_sync.dart          # Centralized version catalog sync
│   ├── workspace_setup/              # Cross-platform bootstrap script
│   └── check_outdated.dart           # Pub.dev outdated audit
├── pubspec.yaml                      # Native Dart Pub Workspace config
└── pubspec_dependencies.yaml         # Centralized Version Catalog`,
  };

  // Exact Merged PRs section from CV PDF (2 structured entries matching CV verbatim)
  readonly contributions: OpenSourceContribution[] = [
    {
      id: 'flutter-packages',
      repository: 'flutter/packages',
      scope: 'go_router_builder',
      prSummaryVi: '3 PRs đã merge',
      prSummaryEn: '3 merged PRs',
      descriptionVi:
        '3 Pull Requests đã được merge vào kho chính thức của Google Flutter (flutter/packages), sửa lỗi xử lý tham số không hợp lệ, lỗi kiểu null-safety trên path/query params và cảnh báo analyzer trong mã sinh tự động.',
      descriptionEn:
        '3 merged PRs to Google\'s official Flutter repository fixing invalid parameter handling, null-safety type errors on path/query params, and generated analyzer warnings.',
      url: 'https://github.com/flutter/packages/pulls?q=is%3Apr+author%3ACaoGiaHieu-dev+is%3Amerged',
    },
    {
      id: 'l10n-ecosystem',
      repository: 'l10n_mapper_generator & Ecosystem',
      scope: 'kwado-tech/l10n_mapper · flutter_google_cast · app_version_update · get_time_ago',
      prSummaryVi: '3 PRs + đóng góp hệ sinh thái',
      prSummaryEn: '3 PRs + ecosystem merges',
      descriptionVi:
        '3 Pull Requests đã merge vào kwado-tech/l10n_mapper cùng các đóng góp đã được merge cho flutter_google_cast, app_version_update và get_time_ago.',
      descriptionEn:
        '3 merged PRs to kwado-tech/l10n_mapper plus merged contributions to flutter_google_cast, app_version_update, and get_time_ago.',
      url: 'https://github.com/CaoGiaHieu-dev',
    },
  ];

  readonly education: EducationItem = {
    degreeVi: 'Cử nhân Công nghệ Thông tin (Bachelor of Information Technology)',
    degreeEn: 'Bachelor of Information Technology',
    institutionVi: 'Đại học Tôn Đức Thắng (Ton Duc Thang University)',
    institutionEn: 'Ton Duc Thang University',
    period: '2017 – 2021',
  };
}
