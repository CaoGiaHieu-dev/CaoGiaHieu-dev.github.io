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
  /** Role or kind of project, shown after the name. */
  tag?: Text;
  period: Text;
  stack: string;
  points: Text[];
}

export const PROFILE = {
  name: 'Cao Gia Hiếu',
  role: 'Senior Flutter Developer',
  location: { vi: 'TP. Hồ Chí Minh, Việt Nam', en: 'Ho Chi Minh City, Vietnam' },
  email: 'caogiahieu99@gmail.com',
  github: 'https://github.com/CaoGiaHieu-dev',
  facebook: 'https://www.facebook.com/hieu.shjn/',
  cv: 'assets/CV_Cao_Gia_Hieu_Mobile_Developer.pdf',
  lead: {
    vi: 'Hơn 5 năm làm Flutter & Dart, hơn 6 năm phát triển phần mềm, chuyên về ví điện tử, eKYC ngân hàng và ứng dụng giao dịch crypto.',
    en: '5+ years of Flutter & Dart and 6+ years in software development, building digital wallets, banking eKYC and crypto trading apps.',
  },
  summary: {
    vi: 'Đã phát triển SDK eKYC nội bộ đang chạy thật tại PGBank và Bac A Bank. Tự viết plugin native bằng Java/Kotlin và Swift/Objective-C, hướng dẫn kỹ sư junior, và là tác giả các package có kiểm thử đầy đủ trên pub.dev.',
    en: 'Developed an in-house eKYC SDK running in production at PGBank & Bac A Bank. Writes native plugins in Java/Kotlin and Swift/Objective-C, mentors junior engineers, and authors well-tested packages on pub.dev.',
  },
};

export const KEY_FIGURES: { value: Text; label: Localized }[] = [
  {
    value: '>10s → ~3s',
    label: { vi: 'thời gian tải dữ liệu ví tại NextSoft', en: 'wallet data loading at NextSoft' },
  },
  {
    value: '90%+',
    label: { vi: 'code dùng chung trên 4 nền tảng ở Sayyo', en: 'code shared across 4 platforms in Sayyo' },
  },
  {
    value: '1.9k+',
    label: {
      vi: 'lượt tải http_security_pinning mỗi tháng',
      en: 'monthly downloads of http_security_pinning',
    },
  },
  {
    value: { vi: '3 PR', en: '3 PRs' },
    label: {
      vi: 'đã merge vào flutter/packages của Google',
      en: "merged into Google's flutter/packages",
    },
  },
];

export const CURRENT_JOB = {
  id: 'nextsoft',
  role: 'Flutter Developer',
  company: 'NextSoft Limited',
  period: { vi: '04/2026 – nay', en: '04/2026 – Present' },
  stack:
    'Flutter, Dart, BLoC, Freezed, GetIt/Injectable, GoRouter, ObjectBox, gRPC/Protobuf, Li.Fi, AEON Pay',
  highlights: [
    {
      title: { vi: 'Tải ví nhanh hơn khoảng 70%', en: 'Wallet loading cut by about 70%' },
      body: {
        vi: 'Giảm thời gian tải dữ liệu ví từ hơn 10 giây xuống khoảng 3 giây. Khi nhập ví nhiều tài khoản, tài khoản đầu tiên mở ngay, phần còn lại khôi phục ở chế độ nền.',
        en: 'Reduced wallet data loading from >10s to ~3s. Multi-account wallet import now opens the first account immediately and restores the rest in the background.',
      },
    },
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
  ] satisfies ClientProject[],
  /** Shown folded, to keep the page to its highlights. */
  moreProjects: [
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
    vi: 'Game hành động vượt ải co-op đề tài Tam Quốc chạy ngay trên trình duyệt. Tự xây và phát hành từ đầu đến cuối bằng AI coding agent.',
    en: 'A live browser-based Three Kingdoms co-op action stage-clearing game, independently built and launched end-to-end using AI coding agents.',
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
        vi: 'Thiết kế kiến trúc hệ sinh thái tuyển dụng trên 4 nền tảng (ứng dụng cho ứng viên và nhà tuyển dụng) thuần Flutter, hơn 90% code dùng chung và cache offline-first.',
        en: 'Architected a 4-platform recruitment ecosystem (Job Seeker & Recruiter apps) in pure Flutter with 90%+ shared codebase and offline-first caching.',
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

export const PACKAGES = [
  {
    name: 'http_security_pinning',
    points: '160/160',
    downloads: '1.9k+',
    body: {
      vi: 'HttpClient bảo mật mặc định cho Flutter/Dart: ghim chứng chỉ TLS bằng SPKI SHA-256 (dio/http), có code native Android (Java) và iOS (Objective-C), xác thực phản hồi bằng Ed25519 trên Web. Hơn 170 test Dart cùng test native.',
      en: 'Secure-by-default Flutter/Dart HttpClient with TLS SPKI SHA-256 certificate pinning (dio/http), with native Android (Java) and iOS (Objective-C) code and Ed25519 response verification for Web. Covered by 170+ Dart tests plus native tests.',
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
      vi: 'Logger có cấu trúc, gọn nhẹ cho Dart/Flutter: màu ANSI theo mức độ, kiểm soát cắt ngắn nội dung và hơn 70 test.',
      en: 'Lightweight structured logger for Dart/Flutter with ANSI severity formatting, truncation controls, and 70+ tests.',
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
    vi: 'Template Flutter monorepo theo Clean Architecture cho 6 nền tảng, sẵn sàng cho production, dựng bằng Dart Pub Workspaces và Dependency Injection, có hơn 1.500 test tự động và CI bằng GitHub Actions.',
    en: 'Production-ready 6-platform Clean Architecture Flutter monorepo template built with Dart Pub Workspaces and Dependency Injection, with 1,500+ automated tests and GitHub Actions CI.',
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

export const SKILLS: { group: Text; items: Text }[] = [
  {
    group: { vi: 'Nền tảng di động', en: 'Mobile & Core' },
    items: {
      vi: 'Flutter, Dart, Đa nền tảng (iOS, Android, Web, Desktop), Phát triển SDK & plugin, Add-to-App',
      en: 'Flutter, Dart, Cross-Platform (iOS, Android, Web, Desktop), SDK & Plugin Development, Add-to-App',
    },
  },
  {
    group: { vi: 'Native', en: 'Native' },
    items: {
      vi: 'Java/Kotlin, Swift/Objective-C, Method Channels, FlutterEngine caching, Google ML Kit, OpenCV, NFC, Google Cast',
      en: 'Java/Kotlin, Swift/Objective-C, Method Channels, FlutterEngine Caching, Google ML Kit, OpenCV, NFC, Google Cast',
    },
  },
  {
    group: { vi: 'State & kiến trúc', en: 'State & Architecture' },
    items: {
      vi: 'BLoC, Provider, GetX, GetIt/Injectable, Clean Architecture, Kiến trúc module / micro-app, Monorepo (Pub Workspaces), Offline-first',
      en: 'BLoC, Provider, GetX, GetIt/Injectable, Clean Architecture, Modular / Micro-App Architecture, Monorepo (Pub Workspaces), Offline-First',
    },
  },
  {
    group: { vi: 'Bảo mật', en: 'Security' },
    items: {
      vi: 'Ghim chứng chỉ TLS/SPKI, Lưu trữ an toàn (Keychain/Keystore), Phát hiện root/jailbreak, eKYC (OCR & liveness)',
      en: 'TLS/SPKI Certificate Pinning, Secure Storage (Keychain/Keystore), Root/Jailbreak Detection, eKYC (OCR & Liveness Detection)',
    },
  },
  {
    group: { vi: 'Thanh toán & kết nối', en: 'Payments & Networking' },
    items: {
      vi: 'EMVCo QR, Ví đa chuỗi (EVM, TRON), RESTful API, gRPC/Protobuf, WebSocket, Agora, PubNub',
      en: 'EMVCo QR, Multi-Chain Wallets (EVM, TRON), RESTful API, gRPC/Protobuf, WebSocket, Agora, PubNub',
    },
  },
  {
    group: { vi: 'Kiểm thử & phát hành', en: 'Testing & Delivery' },
    items: {
      vi: 'Unit & integration test (mã nguồn mở), GitHub Actions, Fastlane, Firebase, Phát hành App Store & Play Store, Git/GitHub',
      en: 'Unit & Integration Tests (open source), GitHub Actions, Fastlane, Firebase, App Store & Play Store Release, Git/GitHub',
    },
  },
  {
    group: { vi: 'Phát triển có AI hỗ trợ', en: 'AI-Assisted Development' },
    items: {
      vi: 'AI coding agent, Dựng prototype nhanh, Phát triển theo spec & workflow',
      en: 'AI Coding Agents, Rapid Prototyping, Spec & Workflow-Driven Development',
    },
  },
  {
    group: { vi: 'Web & Backend', en: 'Web & Backend' },
    items: {
      vi: 'Vue.js, JavaScript, PHP (Laravel, CakePHP)',
      en: 'Vue.js, JavaScript, PHP (Laravel, CakePHP)',
    },
  },
  {
    group: { vi: 'Ngôn ngữ', en: 'Languages' },
    items: {
      vi: 'Tiếng Việt (bản ngữ), Tiếng Anh (đọc viết kỹ thuật)',
      en: 'Vietnamese (native), English (technical reading & writing)',
    },
  },
];

export const EDUCATION = {
  degree: { vi: 'Cử nhân Công nghệ Thông tin', en: 'Bachelor of Information Technology' },
  school: { vi: 'Đại học Tôn Đức Thắng', en: 'Ton Duc Thang University' },
  period: '2017 – 2021',
};
