import { Localized } from './translation';

/**
 * All site content, taken from the CV in public/assets/CV_Cao_Gia_Hieu_Mobile_Developer.pdf.
 * When the CV changes, replace that file and update this one.
 */

type Text = Localized | string;

export interface Highlight {
  title: Text;
  body: Text;
}

export interface ClientProject {
  id: string;
  name: Text;
  tag?: Text;
  period: Text;
  stack: string;
  points: Text[];
}

export interface TimelineRow {
  name: Text;
  /** Fragment of the entry this row links to. */
  target: string;
  kind: 'job' | 'client' | 'freelance';
  /** Year and month, 1-based. */
  from: [number, number];
  /** Last month included; omitted when still running. */
  to?: [number, number];
  /** The CV gives only the year, so the start is drawn faded. */
  fuzzyStart?: boolean;
}

export const PROFILE = {
  name: 'Cao Gia Hiếu',
  role: 'Mobile Developer',
  location: { vi: 'TP. Hồ Chí Minh, Việt Nam', en: 'Ho Chi Minh City, Vietnam' },
  email: 'caogiahieu99@gmail.com',
  github: 'https://github.com/CaoGiaHieu-dev',
  facebook: 'https://www.facebook.com/hieu.shjn/',
  cv: 'assets/CV_Cao_Gia_Hieu_Mobile_Developer.pdf',
  lead: {
    vi: 'Hơn 5 năm làm Flutter & Dart, hơn 6 năm phát triển phần mềm, chuyên về ứng dụng đa nền tảng, SDK tái sử dụng và kiến trúc module.',
    en: '5+ years of Flutter & Dart and 6+ years in software development, specializing in cross-platform applications, reusable SDKs and modular architectures.',
  },
  summary: {
    vi: 'Đã đưa sản phẩm ra thực tế trong mảng fintech, ví điện tử, eKYC ngân hàng (PGBank và Bac A Bank) và chuyển đổi Add-to-App. Có kinh nghiệm hướng dẫn kỹ sư, dùng quy trình phát triển có AI hỗ trợ để bàn giao nhanh hơn, và là tác giả package trên pub.dev, có đóng góp vào flutter/packages của Google.',
    en: "Proven delivery across fintech, digital wallets, banking eKYC (deployed to PGBank & Bac A Bank) and Add-to-App migrations. Experienced in mentoring engineers, using AI-assisted workflows to accelerate delivery, and authoring open-source Flutter packages on pub.dev and contributing to Google's official flutter/packages.",
  },
};

export const CURRENT_JOB = {
  id: 'nextsoft',
  role: 'Flutter Developer',
  company: 'NextSoft Limited',
  period: { vi: '04/2026 – nay', en: '04/2026 – Present' },
  stack:
    'Flutter, Dart, BLoC, Freezed, GetIt/Injectable, GoRouter, ObjectBox, gRPC/Protobuf, Li.Fi, AEON Pay',
  heading: {
    vi: 'Đang xây ví crypto bên trong một ứng dụng chat',
    en: 'Now building the crypto wallet inside a chat app',
  },
  highlights: [
    {
      title: { vi: 'Thanh toán QR với AEON Pay', en: 'AEON Pay QR payments' },
      body: {
        vi: 'Người đóng góp chính cho luồng thanh toán crypto sang tiền pháp định: đọc và kiểm tra mã EMVCo QR tĩnh/động, hạn mức và tỷ giá, thời hạn đơn, trạng thái đơn trực tiếp và đồng bộ lịch sử thanh toán.',
        en: 'Main contributor to crypto-to-fiat QR payments: static/dynamic EMVCo QR parsing and validation, limits and rates, order expiry, live order status, and payment history sync.',
      },
    },
    {
      title: { vi: 'Swap và bridge đa chuỗi', en: 'Swaps and cross-chain bridging' },
      body: {
        vi: 'Đồng phát triển luồng swap TBUSD/USDT nhiều bước, hỗ trợ TRON và Ethereum; tham gia phần bridge đa chuỗi qua Li.Fi (chọn tuyến, thực thi, phí).',
        en: 'Co-developed the multi-step TBUSD/USDT swap flow with TRON and Ethereum support, and contributed to cross-chain bridging through Li.Fi (route selection, execution, fees).',
      },
    },
    {
      title: { vi: 'Tái cấu trúc module ví', en: 'Wallet module restructure' },
      body: {
        vi: 'Tách module ví của ứng dụng chat kiêm ví crypto thành các lớp core, shared và feature, và tiếp tục phát triển trên nền đó.',
        en: 'Restructured the wallet module of a chat and crypto-wallet app into core, shared and feature layers, and continue to develop it.',
      },
    },
    {
      title: { vi: 'Ví đa chữ ký, đang phát triển', en: 'Multi-signature wallets, in development' },
      body: {
        vi: 'Tham gia xây ví đa chữ ký trên TBChain, BNB Chain và TRON: lời mời, tạo tài khoản on-chain, đồng ký và chuyển tiền.',
        en: 'Contributing to multi-signature wallets on TBChain, BNB Chain and TRON: invitations, on-chain account creation, co-signing and transfers.',
      },
    },
    {
      title: { vi: 'Ví riêng cho phòng chat', en: 'Wallets for private chat rooms' },
      body: {
        vi: 'Xây ví tách biệt cho phòng chat riêng tư, sao lưu seed phrase bằng QR và đồng bộ địa chỉ nhận giữa các thiết bị.',
        en: 'Built isolated wallets for private chat rooms, QR seed-phrase backup, and cross-device receive-address sync.',
      },
    },
    {
      title: { vi: 'Thị trường dự đoán', en: 'Prediction markets' },
      body: {
        vi: 'Phát triển đăng nhập tài khoản, nạp tiền, vị thế, lệnh đang mở và các thao tác bán/đổi thưởng/gộp.',
        en: 'Developed account sign-in, deposits, positions, open orders, and sell/redeem/merge.',
      },
    },
    {
      title: { vi: 'Tải ví nhanh hơn khoảng 70%', en: 'Wallet loading cut by about 70%' },
      body: {
        vi: 'Giảm thời gian tải dữ liệu ví từ hơn 10 giây xuống khoảng 3 giây. Khi nhập ví nhiều tài khoản, tài khoản đầu tiên mở ngay, phần còn lại khôi phục ở chế độ nền.',
        en: 'Reduced wallet data loading from >10s to ~3s. Multi-account wallet import now opens the first account immediately and restores the rest in the background.',
      },
    },
  ] satisfies Highlight[],
};

export const GMO = {
  id: 'gmo',
  role: 'Flutter Developer',
  company: 'GMO-Z.com RUNSYSTEM',
  period: '06/2021 – 04/2026',
  points: [
    {
      vi: 'Thiết kế từ đầu các SDK nội bộ, UI framework tái sử dụng và core codebase; trao đổi trực tiếp với khách hàng quốc tế về kiến trúc và giải pháp kỹ thuật.',
      en: 'Designed internal SDKs, reusable UI frameworks, and core codebases from scratch; consulted directly with international clients on architecture and technical solutions.',
    },
    {
      vi: 'Xây dựng CI/CD tự động (Fastlane, GitHub Actions, CLI scripts), hướng dẫn kỹ sư junior và review code định kỳ để giữ chất lượng.',
      en: 'Built automated CI/CD pipelines (Fastlane, GitHub Actions, CLI scripts), mentored junior engineers, and conducted regular code reviews to uphold code quality.',
    },
  ] satisfies Text[],
  projects: [
    {
      id: 'ekyc',
      name: 'eKYC System',
      tag: { vi: 'SDK lõi nội bộ', en: 'Core in-house SDK' },
      period: '06/2021 – 04/2026',
      stack: 'Flutter, Google ML Kit, Native Android/iOS SDK, Method Channels, NFC',
      points: [
        {
          vi: 'Liên tục phát triển và bảo trì SDK eKYC lõi song song với các dự án khách hàng, kết nối thư viện native Android/iOS để OCR giấy tờ, đọc chip NFC và nhận diện khuôn mặt thật (liveness) theo thời gian thực bằng Google ML Kit.',
          en: 'Continuously developed and maintained the core eKYC SDK alongside client projects, bridging native Android/iOS libraries for document OCR, NFC chip reading, and Google ML Kit real-time facial liveness detection.',
        },
        {
          vi: 'Tích hợp và bàn giao SDK vào các ứng dụng ngân hàng, doanh nghiệp đang vận hành tại Việt Nam, gồm PGBank, Bac A Bank và các dịch vụ eKYC bên thứ ba.',
          en: 'Embedded and delivered the SDK into production Vietnamese banking and enterprise apps, including PGBank, Bac A Bank, and third-party eKYC services.',
        },
      ],
    },
    {
      id: 'sport-news',
      name: 'Sport News',
      period: '12/2025 – 04/2026',
      stack: 'Flutter, Google Cast',
      points: [
        {
          vi: 'Bảo trì ứng dụng và xây tính năng phát video lên smart TV qua Google Cast, trong đó có một bản sửa lỗi đã được merge vào flutter_google_cast.',
          en: 'Maintained the mobile app and built Google Cast video streaming to smart TVs, including an upstream fix merged into flutter_google_cast.',
        },
      ],
    },
    {
      id: 'cansuke',
      name: 'Cansuke',
      period: '06/2025 – 11/2025',
      stack: 'Flutter (Add-to-App), Micro-Apps, Native Android/iOS, Method Channels',
      points: [
        {
          vi: 'Chuyển ứng dụng native cũ sang Flutter, tách tính năng thành các micro-app dễ mở rộng, dùng chung xác thực và chia sẻ dữ liệu hai chiều giữa host và module.',
          en: 'Migrated a legacy native app to Flutter, decoupling features into scalable micro-apps with unified authentication and bidirectional host-module data sharing.',
        },
        {
          vi: 'Tối ưu bộ nhớ và hiệu năng khi thay đổi cấu hình bằng FlutterEngine caching; xử lý xung đột bảo mật và dependency phía native qua Method Channels.',
          en: 'Optimized memory and performance across configuration changes via FlutterEngine caching and resolved native security/dependency conflicts via Method Channels.',
        },
      ],
    },
    {
      id: 'zcom-ex',
      name: 'Z.COM EX',
      tag: { vi: 'Sàn giao dịch crypto', en: 'Crypto exchange' },
      period: '02/2023 – 04/2024',
      stack: 'Flutter, BLoC, WebSocket, REST API, TradingView Charts',
      points: [
        {
          vi: 'Phụ trách các module giao dịch cốt lõi, gồm sổ lệnh thời gian thực và quản lý vị thế, cập nhật qua WebSocket trong chưa đầy một giây.',
          en: 'Owned and developed core crypto trading modules, including real-time order books and position management with sub-second WebSocket updates.',
        },
        {
          vi: 'Tích hợp biểu đồ TradingView nhiều khung thời gian cùng các chỉ báo kỹ thuật để phân tích thị trường trực tiếp.',
          en: 'Integrated TradingView charts with multiple timeframes and technical indicators for live market analysis.',
        },
      ],
    },
    {
      id: 'module-cms',
      name: 'Module CMS',
      period: '10/2024 – 01/2025',
      stack: 'Vue.js, PHP (Laravel, CakePHP)',
      points: [
        {
          vi: 'Xây kiến trúc CMS theo module để mở rộng tính năng gọn hơn.',
          en: 'Built a modular CMS architecture for streamlined feature expansion.',
        },
      ],
    },
    {
      id: 'smart-ocr',
      name: 'SMART OCR',
      period: '06/2021 – 02/2022',
      stack: 'Flutter, OpenCV, GetX',
      points: [
        {
          vi: 'Xây pipeline quét tài liệu và nhận diện vật thể bằng OpenCV, kèm quản lý tệp cục bộ và xuất PDF/văn bản.',
          en: 'Built OpenCV document scanning and object detection pipelines with local file management and PDF/text export workflows.',
        },
      ],
    },
    {
      id: 'chiikipay',
      name: 'CHIIKIPAY',
      period: '08/2021 – 10/2021',
      stack: 'Flutter, GetX, Google Maps',
      points: [
        {
          vi: 'Làm luồng thanh toán bằng mã QR, xác thực bảo mật và gom cụm cửa hàng trên Google Maps.',
          en: 'Implemented QR-code payment flows, secure authentication, and Google Maps merchant clustering.',
        },
      ],
    },
  ] satisfies ClientProject[],
};

export const EARLIER_JOBS: ClientProject[] = [
  {
    id: 'anflash',
    name: 'ANFLASH',
    tag: 'PHP Developer',
    period: '2020 – 2021',
    stack: 'PHP, Laravel',
    points: [
      {
        vi: 'Phát triển kiến trúc backend thương mại điện tử và RESTful API bằng Laravel cho ứng dụng di động và web.',
        en: 'Developed e-commerce backend architecture and RESTful APIs using Laravel to support mobile and web clients.',
      },
    ],
  },
  {
    id: 'tien-phong',
    name: 'Tien Phong',
    tag: { vi: 'Thực tập sinh C#', en: 'C# Intern' },
    period: '2019 – 2020',
    stack: 'C#',
    points: [
      {
        vi: 'Viết công cụ kiểm thử tự động bằng C#.',
        en: 'Implemented an automated testing tool using C#.',
      },
    ],
  },
];

export const GAME = {
  id: 'danh-tuong-tam-quoc',
  name: 'Danh Tướng Tam Quốc',
  url: 'https://danhtuongtamquoc.com',
  host: 'danhtuongtamquoc.com',
  image: 'assets/danh-tuong-tam-quoc.webp',
  imageAlt: {
    vi: 'Trang chủ game Danh Tướng Tam Quốc: các võ tướng trước cổng thành lúc hoàng hôn',
    en: 'Danh Tướng Tam Quốc home page: generals in front of a fortress gate at dusk',
  },
  period: { vi: 'Dự án cá nhân, 2026 – nay', en: 'Personal project, 2026 – Present' },
  body: {
    vi: 'Game hành động vượt ải co-op đề tài Tam Quốc chạy ngay trên trình duyệt. Tự xây và phát hành từ đầu đến cuối bằng AI coding agent và quy trình prompt-driven.',
    en: 'A live browser-based Three Kingdoms co-op action stage-clearing game, independently built and launched end-to-end using AI coding agents and rapid prompt-driven workflows.',
  },
};

export const FREELANCE: ClientProject[] = [
  {
    id: 'sayyo',
    name: 'Sayyo',
    tag: { vi: 'Nền tảng tuyển dụng', en: 'Recruitment platform' },
    period: { vi: '04/2024 – 03/2026, vẫn hỗ trợ', en: '04/2024 – 03/2026, ongoing support' },
    stack: 'Flutter (iOS, Android, Web, Desktop), Dart, Clean Architecture',
    points: [
      {
        vi: 'Thiết kế kiến trúc hệ sinh thái tuyển dụng trên 4 nền tảng (ứng dụng cho ứng viên và nhà tuyển dụng) thuần Flutter, với cache offline-first.',
        en: 'Architected a 4-platform recruitment ecosystem (Job Seeker & Recruiter apps) in pure Flutter with offline-first caching.',
      },
      {
        vi: 'Quản lý build flavor, phát hành đa môi trường và tuân thủ App Store / Google Play đến khi bàn giao (03/2026), sau đó tiếp tục hỗ trợ tính năng theo yêu cầu.',
        en: 'Managed build flavors, multi-environment releases, and App Store / Google Play compliance through handover (03/2026), continuing with targeted feature support.',
      },
    ],
  },
  {
    id: 'starcheckin',
    name: 'StarCheckin',
    period: '12/2024 – 04/2025',
    stack: 'Flutter, Agora, Firebase',
    points: [
      {
        vi: 'Nâng cấp toàn bộ dự án lên Flutter SDK mới nhất, thêm hỗ trợ đa cửa sổ, đăng nhập SSO và chat thời gian thực bằng Agora.',
        en: 'Executed full migration to the latest Flutter SDK and implemented multi-window support, SSO authentication, and Agora real-time chat.',
      },
    ],
  },
  {
    id: 'vision20',
    name: 'VISION20',
    period: '06/2022 – 12/2022',
    stack: 'Flutter, GetX, Agora, PubNub',
    points: [
      {
        vi: 'Phát triển chat và gọi video thời gian thực qua Agora và PubNub, tích hợp cổng thanh toán web và tinh chỉnh độ ổn định media trên nhiều điều kiện mạng.',
        en: 'Developed real-time chat and video calling via Agora and PubNub SDKs, integrated web payment gateways, and tuned media reliability across network conditions.',
      },
    ],
  },
];

export const TIMELINE: TimelineRow[] = [
  { name: 'NextSoft', target: 'nextsoft', kind: 'job', from: [2026, 4] },
  { name: 'GMO-Z.com RUNSYSTEM', target: 'gmo', kind: 'job', from: [2021, 6], to: [2026, 4] },
  { name: 'eKYC System', target: 'ekyc', kind: 'client', from: [2021, 6], to: [2026, 4] },
  { name: 'Sport News', target: 'sport-news', kind: 'client', from: [2025, 12], to: [2026, 4] },
  { name: 'Cansuke', target: 'cansuke', kind: 'client', from: [2025, 6], to: [2025, 11] },
  { name: 'Module CMS', target: 'module-cms', kind: 'client', from: [2024, 10], to: [2025, 1] },
  { name: 'Z.COM EX', target: 'zcom-ex', kind: 'client', from: [2023, 2], to: [2024, 4] },
  { name: 'SMART OCR', target: 'smart-ocr', kind: 'client', from: [2021, 6], to: [2022, 2] },
  { name: 'CHIIKIPAY', target: 'chiikipay', kind: 'client', from: [2021, 8], to: [2021, 10] },
  { name: 'Danh Tướng Tam Quốc', target: 'danh-tuong-tam-quoc', kind: 'freelance', from: [2026, 1], fuzzyStart: true },
  { name: 'Sayyo', target: 'sayyo', kind: 'freelance', from: [2024, 4], to: [2026, 3] },
  { name: 'StarCheckin', target: 'starcheckin', kind: 'freelance', from: [2024, 12], to: [2025, 4] },
  { name: 'VISION20', target: 'vision20', kind: 'freelance', from: [2022, 6], to: [2022, 12] },
];

export const PACKAGES = [
  {
    name: 'http_security_pinning',
    points: '160/160',
    downloads: '1.9k+',
    body: {
      vi: 'HttpClient bảo mật mặc định cho Flutter/Dart: ghim chứng chỉ TLS bằng SPKI SHA-256 (dio/http), hỗ trợ iOS SPM và xác thực payload Ed25519 cho Web/WASM.',
      en: 'Secure-by-default Flutter/Dart HttpClient with TLS SPKI SHA-256 certificate pinning (dio/http), iOS SPM support, and Ed25519 payload verification for Web/WASM.',
    },
    install: 'flutter pub add http_security_pinning',
    pub: 'https://pub.dev/packages/http_security_pinning',
    github: 'https://github.com/CaoGiaHieu-dev/http_security_pinning',
  },
  {
    name: 'dynamic_logger',
    points: '160/160',
    downloads: '',
    body: {
      vi: 'Logger có cấu trúc, gọn nhẹ cho Dart/Flutter: màu ANSI theo mức độ, kiểm soát cắt ngắn nội dung và đặt lại trạng thái tách biệt cho từng test.',
      en: 'Lightweight structured logger for Dart/Flutter with ANSI severity formatting, truncation controls, and test-isolated state reset.',
    },
    install: 'flutter pub add dynamic_logger',
    pub: 'https://pub.dev/packages/dynamic_logger',
    github: 'https://github.com/CaoGiaHieu-dev/dynamic_logger',
  },
];

export const MONOREPO = {
  name: 'flutter-monorepo-codebase',
  url: 'https://github.com/CaoGiaHieu-dev/flutter-monorepo-codebase',
  body: {
    vi: 'Template Flutter monorepo theo Clean Architecture cho 6 nền tảng, sẵn sàng cho production, dựng bằng Dart Pub Workspaces và Dependency Injection.',
    en: 'Production-ready 6-platform Clean Architecture Flutter monorepo template built with Dart Pub Workspaces and Dependency Injection.',
  },
};

export const MERGED_PRS: { count: string; repo: string; url: string; body: Localized }[] = [
  {
    count: '3',
    repo: 'flutter/packages',
    url: 'https://github.com/flutter/packages/pulls?q=is%3Apr+author%3ACaoGiaHieu-dev+is%3Amerged',
    body: {
      vi: 'PR đã merge vào go_router_builder trong repo Flutter chính thức của Google: sửa xử lý tham số không hợp lệ, lỗi kiểu null-safety ở path/query param và cảnh báo analyzer trong code sinh ra.',
      en: "merged PRs to go_router_builder in Google's official Flutter repository, fixing invalid parameter handling, null-safety type errors on path/query params, and generated analyzer warnings.",
    },
  },
  {
    count: '3',
    repo: 'kwado-tech/l10n_mapper',
    url: 'https://pub.dev/packages/l10n_mapper_generator',
    body: {
      vi: 'PR đã merge cho l10n_mapper_generator, cùng các đóng góp đã merge vào flutter_google_cast, app_version_update và get_time_ago.',
      en: 'merged PRs to l10n_mapper_generator, plus merged contributions to flutter_google_cast, app_version_update, and get_time_ago.',
    },
  },
];

export const SKILLS: { group: Text; items: string }[] = [
  {
    group: 'Mobile & Core',
    items: 'Flutter, Dart, Cross-Platform (iOS, Android, Web, Desktop), SDK & Plugin Development',
  },
  {
    group: 'State & Architecture',
    items:
      'BLoC, Provider, GetX, GetIt/Injectable, Clean Architecture, Modular / Micro-App Architecture, Monorepo (Pub Workspaces), Offline-First',
  },
  {
    group: { vi: 'Bảo mật, thanh toán & giao thức', en: 'Security, payments & protocols' },
    items:
      'TLS/SPKI Certificate Pinning, eKYC (OCR & Liveness Detection), RESTful API, gRPC/Protobuf, WebSocket, EMVCo QR, Multi-Chain Wallets (EVM, TRON)',
  },
  {
    group: 'Native & CI/CD',
    items:
      'Add-to-App (Android/iOS, FlutterEngine Caching, Method Channels), Google ML Kit, OpenCV, NFC, Google Cast, Agora, PubNub, Git/GitHub, GitHub Actions, Fastlane, Firebase, App Store & Play Store Release',
  },
  {
    group: { vi: 'Phát triển có AI hỗ trợ', en: 'AI-assisted development' },
    items: 'AI Coding Agents, Vibe Coding / Rapid Prototyping, Spec & Workflow-Driven Development',
  },
  { group: 'Web & Backend', items: 'Vue.js, JavaScript, PHP (Laravel, CakePHP)' },
];

export const EDUCATION = {
  degree: { vi: 'Cử nhân Công nghệ Thông tin', en: 'Bachelor of Information Technology' },
  school: { vi: 'Đại học Tôn Đức Thắng', en: 'Ton Duc Thang University' },
  period: '2017 – 2021',
};
