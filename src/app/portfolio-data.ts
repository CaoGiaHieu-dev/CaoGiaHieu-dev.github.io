import { Injectable } from '@angular/core';

export interface MetricItem {
  value: string;
  labelVi: string;
  labelEn: string;
  contextVi: string;
  contextEn: string;
}

export interface SubProject {
  id: string;
  name: string;
  badgeVi?: string;
  badgeEn?: string;
  period: string;
  stack: string;
  highlightsVi: string[];
  highlightsEn: string[];
}

export interface WorkExperience {
  id: string;
  company: string;
  roleVi: string;
  roleEn: string;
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
  name: string;
  roleTagVi: string;
  roleTagEn: string;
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
  versionSpec: string;
  pubPoints: string;
  downloadsVi?: string;
  downloadsEn?: string;
  descriptionVi: string;
  descriptionEn: string;
  pubDevUrl: string;
  githubUrl: string;
  installCommand: string;
  highlights: string[];
  dartSnippet: string;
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
  descriptionVi: string;
  descriptionEn: string;
  layers: MonorepoLayer[];
  tools: MonorepoTool[];
  structureTree: string;
}

export type ContributionCategory = 'flutter' | 'ecosystem';

export interface OpenSourceContribution {
  id: string;
  category: ContributionCategory;
  repository: string;
  scope: string;
  prCountVi: string;
  prCountEn: string;
  titleVi: string;
  titleEn: string;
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
    titleVi: 'Mobile Developer · Flutter & Dart',
    titleEn: 'Mobile Developer · Flutter & Dart',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
    email: 'caogiahieu99@gmail.com',
    github: 'https://github.com/CaoGiaHieu-dev',
    facebook: 'https://www.facebook.com/hieu.shjn/',
    cvUrl: '/assets/aistudio/CV_-_Cao_Gia_Hieu_-_Mobile_Developer_2c7a84f1.pdf',
    currentCompany: 'NextSoft Limited',
    currentRoleVi: 'Flutter Developer · 04/2026 – Hiện tại',
    currentRoleEn: 'Flutter Developer · 04/2026 – Present',
  };

  readonly metrics: MetricItem[] = [
    {
      value: '5+ yrs',
      labelVi: 'Kinh nghiệm Flutter & Dart',
      labelEn: 'Flutter & Dart Experience',
      contextVi: '6+ năm phát triển phần mềm thực chiến',
      contextEn: '6+ years in software development',
    },
    {
      value: '~70%',
      labelVi: 'Tối ưu tốc độ tải Ví',
      labelEn: 'Wallet Load Reduction',
      contextVi: 'Giảm từ >10s xuống ~3s tại NextSoft',
      contextEn: 'Cut from >10s down to ~3s at NextSoft',
    },
    {
      value: '160/160',
      labelVi: 'Điểm Pub.dev tuyệt đối',
      labelEn: 'Perfect Pub.dev Score',
      contextVi: '1.9k+ lượt tải/tháng trên http_security_pinning',
      contextEn: '1.9k+ monthly downloads on http_security_pinning',
    },
    {
      value: '90%+',
      labelVi: 'Tái sử dụng mã nguồn 4 nền tảng',
      labelEn: '4-Platform Code Sharing',
      contextVi: 'iOS, Android, Web & Desktop cho Sayyo',
      contextEn: 'iOS, Android, Web & Desktop on Sayyo',
    },
  ];

  readonly experiences: WorkExperience[] = [
    {
      id: 'nextsoft',
      company: 'NextSoft Limited',
      roleVi: 'Flutter Developer',
      roleEn: 'Flutter Developer',
      periodVi: '04/2026 – Hiện tại',
      periodEn: '04/2026 – Present',
      stack: 'Flutter · Dart · BLoC · Li.Fi Protocol · AEON Pay',
      summaryVi: [
        'Tối ưu hóa hiệu năng tải dữ liệu ví điện tử từ >10 giây xuống còn ~3 giây (giảm ~70%), cải thiện rõ rệt tốc độ khởi động và phản hồi danh mục tài sản.',
        'Tham gia tái cấu trúc module ví theo định hướng core/component-first, hỗ trợ cầu nối token đa chuỗi và hoán đổi native-chain (Li.Fi trên EVM, TRON, TBC) cùng thanh toán mã QR crypto (AEON Pay).',
      ],
      summaryEn: [
        'Optimized wallet data loading performance from >10s down to ~3s (~70% reduction), significantly improving startup and portfolio responsiveness.',
        'Support wallet module restructuring (core/component-first), cross-chain token bridging and native-chain swaps (Li.Fi across EVM, TRON, TBC), and crypto QR-code payments (AEON Pay).',
      ],
    },
    {
      id: 'gmo-runsystem',
      company: 'GMO-Z.com RUNSYSTEM',
      roleVi: 'Flutter Developer',
      roleEn: 'Flutter Developer',
      periodVi: '06/2021 – 04/2026',
      periodEn: '06/2021 – 04/2026',
      stack: 'Flutter · Native Android/iOS · Add-to-App · Google ML Kit · OpenCV · Fastlane · CI/CD',
      summaryVi: [
        'Thiết kế các bộ SDK nội bộ, thư viện UI tái sử dụng và bộ khung codebase chuẩn từ đầu; trực tiếp tư vấn kiến trúc và giải pháp kỹ thuật với khách hàng quốc tế.',
        'Xây dựng hệ thống CI/CD tự động (Fastlane, GitHub Actions, CLI scripts), hướng dẫn kỹ sư mới (mentoring) và thực hiện code review định kỳ để duy trì chất lượng mã nguồn.',
      ],
      summaryEn: [
        'Designed internal SDKs, reusable UI frameworks, and core codebases from scratch; consulted directly with international clients on architecture and technical solutions.',
        'Built automated CI/CD pipelines (Fastlane, GitHub Actions, CLI scripts), mentored junior engineers, and conducted regular code reviews to uphold code quality.',
      ],
      subProjects: [
        {
          id: 'ekyc-sdk',
          name: 'eKYC System',
          badgeVi: 'Core In-House SDK',
          badgeEn: 'Core In-House SDK',
          period: '06/2021 – 04/2026',
          stack: 'Flutter · Google ML Kit · Native Android/iOS SDK · Method Channels · NFC',
          highlightsVi: [
            'Liên tục phát triển và bảo trì bộ core eKYC SDK song song với các dự án khách hàng, kết nối thư viện native Android/iOS cho nhận dạng giấy tờ OCR, đọc chip NFC và xác thực thực thể khuôn mặt thời gian thực bằng Google ML Kit.',
            'Tích hợp và bàn giao thành công bộ SDK vào các ứng dụng ngân hàng & doanh nghiệp tại Việt Nam trên môi trường production, bao gồm PGBank, Bac A Bank và các dịch vụ eKYC bên thứ ba.',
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
          stack: 'Flutter · Google Cast',
          highlightsVi: [
            'Bảo trì ứng dụng di động và xây dựng tính năng phát trực tuyến video lên Smart TV qua Google Cast, đồng thời đóng góp bản sửa lỗi upstream đã được merge vào flutter_google_cast.',
          ],
          highlightsEn: [
            'Maintained the mobile app and built Google Cast video streaming to smart TVs, including an upstream fix merged into flutter_google_cast.',
          ],
        },
        {
          id: 'cansuke',
          name: 'Cansuke',
          badgeVi: 'Add-to-App · Micro-Apps',
          badgeEn: 'Add-to-App · Micro-Apps',
          period: '06/2025 – 11/2025',
          stack: 'Flutter (Add-to-App) · Micro-Apps · Native Android/iOS · Method Channels',
          highlightsVi: [
            'Chuyển đổi ứng dụng native cũ sang Flutter, tách rời tính năng thành các micro-app mở rộng được với cơ chế xác thực đồng nhất và chia sẻ dữ liệu hai chiều giữa host và module.',
            'Tối ưu bộ nhớ và hiệu năng qua các thay đổi cấu hình bằng kỹ thuật FlutterEngine caching, đồng thời giải quyết xung đột bảo mật/phụ thuộc ở tầng native thông qua Method Channels.',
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
          stack: 'Flutter · BLoC · WebSocket · REST API · TradingView Charts',
          highlightsVi: [
            'Phụ trách và phát triển các module giao dịch tiền mã hóa cốt lõi, bao gồm sổ lệnh (order book) thời gian thực và quản lý vị thế với tốc độ cập nhật WebSocket dưới 1 giây.',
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
          stack: 'Flutter · OpenCV · GetX',
          highlightsVi: [
            'Xây dựng pipeline quét tài liệu và nhận diện vật thể bằng OpenCV kết hợp quản lý tệp cục bộ và luồng xuất định dạng PDF/văn bản.',
          ],
          highlightsEn: [
            'Built OpenCV document scanning and object detection pipelines with local file management and PDF/text export workflows.',
          ],
        },
        {
          id: 'additional-client',
          name: 'Module CMS & CHIIKIPAY',
          period: '2021 & 2024 – 2025',
          stack: 'Vue.js · PHP (Laravel, CakePHP) · Flutter · GetX · Google Maps',
          highlightsVi: [
            'Module CMS (10/2024 – 01/2025): Xây dựng kiến trúc CMS theo dạng module (Vue.js, Laravel, CakePHP) giúp mở rộng tính năng linh hoạt.',
            'CHIIKIPAY (08/2021 – 10/2021): Triển khai luồng thanh toán mã QR, xác thực bảo mật và gom cụm điểm chấp nhận thanh toán trên Google Maps.',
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
      roleVi: 'PHP Developer',
      roleEn: 'PHP Developer',
      periodVi: '2020 – 2021',
      periodEn: '2020 – 2021',
      stack: 'PHP · Laravel · RESTful API',
      summaryVi: [
        'Phát triển kiến trúc backend thương mại điện tử và hệ thống RESTful API bằng Laravel phục vụ cả ứng dụng di động và web.',
      ],
      summaryEn: [
        'Developed e-commerce backend architecture and RESTful APIs using Laravel to support mobile and web clients.',
      ],
    },
    {
      id: 'tien-phong',
      company: 'Tien Phong',
      roleVi: 'C# Intern',
      roleEn: 'C# Intern',
      periodVi: '2019 – 2020',
      periodEn: '2019 – 2020',
      stack: 'C# · Automated Testing',
      summaryVi: [
        'Triển khai công cụ kiểm thử tự động (automated testing tool) bằng ngôn ngữ C#.',
      ],
      summaryEn: [
        'Implemented an automated testing tool using C#.',
      ],
    },
  ];

  readonly education: EducationItem = {
    degreeVi: 'Cử nhân Công nghệ Thông tin',
    degreeEn: 'Bachelor of Information Technology',
    institutionVi: 'Đại học Tôn Đức Thắng (Ton Duc Thang University)',
    institutionEn: 'Ton Duc Thang University',
    period: '2017 – 2021',
  };

  readonly selectedProjects: SelectedProject[] = [
    {
      id: 'danh-tuong-tam-quoc',
      category: 'ai-personal',
      name: 'Danh Tướng Tam Quốc',
      roleTagVi: 'Dự án cá nhân · AI Vibe Coding',
      roleTagEn: 'Personal · AI Vibe Coding',
      periodVi: '2026 – Hiện tại',
      periodEn: '2026 – Present',
      stack: 'AI-Assisted Dev (Vibe Coding) · Browser Action Game',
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
      name: 'Sayyo',
      roleTagVi: 'Nền tảng tuyển dụng 4 nền tảng',
      roleTagEn: 'Multi-Platform Recruitment Platform',
      periodVi: '04/2024 – 03/2026 (Hỗ trợ)',
      periodEn: '04/2024 – 03/2026 (Support)',
      stack: 'Flutter (iOS, Android, Web, Desktop) · Dart · Clean Architecture',
      highlightsVi: [
        'Kiến trúc hệ sinh thái tuyển dụng 4 nền tảng (ứng dụng Ứng viên & Nhà tuyển dụng) hoàn toàn bằng Flutter với hơn 90% mã nguồn dùng chung và bộ nhớ đệm offline-first.',
        'Quản lý build flavors, phát hành đa môi trường và tuân thủ quy định App Store / Google Play xuyên suốt quá trình bàn giao (03/2026), tiếp tục hỗ trợ các tính năng chuyên sâu.',
      ],
      highlightsEn: [
        'Architected a 4-platform recruitment ecosystem (Job Seeker & Recruiter apps) in pure Flutter with 90%+ shared codebase and offline-first caching.',
        'Managed build flavors, multi-environment releases, and App Store / Google Play compliance through handover (03/2026), continuing with targeted feature support.',
      ],
    },
    {
      id: 'starcheckin',
      category: 'flutter',
      name: 'StarCheckin',
      roleTagVi: 'Di trú SDK & Giao tiếp thời gian thực',
      roleTagEn: 'SDK Migration & Real-Time Collaboration',
      periodVi: '12/2024 – 04/2025',
      periodEn: '12/2024 – 04/2025',
      stack: 'Flutter · Agora · Firebase',
      highlightsVi: [
        'Thực hiện chuyển đổi toàn diện lên phiên bản Flutter SDK mới nhất, đồng thời triển khai hỗ trợ đa cửa sổ (multi-window), xác thực SSO và trò chuyện thời gian thực qua Agora.',
      ],
      highlightsEn: [
        'Executed full migration to the latest Flutter SDK and implemented multi-window support, SSO authentication, and Agora real-time chat.',
      ],
    },
    {
      id: 'vision20',
      category: 'flutter',
      name: 'VISION20',
      roleTagVi: 'Chat & Gọi video thời gian thực',
      roleTagEn: 'Real-Time Chat & Video Calling',
      periodVi: '06/2022 – 12/2022',
      periodEn: '06/2022 – 12/2022',
      stack: 'Flutter · GetX · Agora · PubNub',
      highlightsVi: [
        'Phát triển hệ thống nhắn tin và gọi video thời gian thực qua SDK Agora và PubNub, tích hợp cổng thanh toán web và tinh chỉnh độ ổn định truyền tải media trên nhiều điều kiện mạng.',
      ],
      highlightsEn: [
        'Developed real-time chat and video calling via Agora and PubNub SDKs, integrated web payment gateways, and tuned media reliability across network conditions.',
      ],
    },
  ];

  readonly skillGroups: SkillGroup[] = [
    {
      id: 'mobile-core',
      titleVi: 'Mobile & Core',
      titleEn: 'Mobile & Core',
      items: ['Flutter', 'Dart', 'Cross-Platform (iOS, Android, Web, Desktop)', 'SDK & Plugin Development'],
    },
    {
      id: 'state-arch',
      titleVi: 'State & Kiến trúc',
      titleEn: 'State & Architecture',
      items: ['BLoC', 'Provider', 'GetX', 'Clean Architecture', 'Modular / Micro-App Architecture', 'Monorepo (Pub Workspaces)', 'Offline-First'],
    },
    {
      id: 'ai-dev',
      titleVi: 'Phát triển hỗ trợ AI',
      titleEn: 'AI-Assisted Development',
      items: ['AI Coding Agents', 'Vibe Coding / Rapid Prototyping', 'Spec & Workflow-Driven Development'],
    },
    {
      id: 'stack-security',
      titleVi: 'Bảo mật & Giao thức',
      titleEn: 'Stack & Security Knowledge',
      items: ['TLS/SPKI Certificate Pinning', 'eKYC (OCR & Liveness Detection)', 'RESTful API', 'WebSocket'],
    },
    {
      id: 'native-cicd',
      titleVi: 'Native & CI/CD',
      titleEn: 'Native & CI/CD',
      items: ['Add-to-App (Android/iOS, FlutterEngine Caching, Method Channels)', 'Google ML Kit', 'OpenCV', 'NFC', 'Google Cast', 'Agora', 'PubNub', 'Git/GitHub', 'GitHub Actions', 'Fastlane', 'Firebase', 'App Store & Play Store Release'],
    },
    {
      id: 'web-backend',
      titleVi: 'Web & Backend',
      titleEn: 'Web & Backend',
      items: ['Vue.js', 'JavaScript', 'PHP (Laravel, CakePHP)'],
    },
  ];

  // Exactly the 2 flagship 160/160 pub.dev packages listed in the new CV
  readonly publishedPackages: PubPackage[] = [
    {
      id: 'http-security-pinning',
      name: 'http_security_pinning',
      versionSpec: '^2.0.0',
      pubPoints: '160/160 pub points',
      downloadsVi: '1.9k+ lượt tải/tháng',
      downloadsEn: '1.9k+ monthly downloads',
      descriptionVi: 'Thư viện HttpClient bảo mật mặc định (secure-by-default) cho Flutter/Dart với ghim chứng chỉ TLS SPKI SHA-256 (hỗ trợ dio/http), iOS Swift Package Manager (SPM) và xác thực payload Ed25519 cho Web/WASM.',
      descriptionEn: 'Secure-by-default Flutter/Dart HttpClient with TLS SPKI SHA-256 certificate pinning (dio/http), iOS SPM support, and Ed25519 payload verification for Web/WASM.',
      pubDevUrl: 'https://pub.dev/packages/http_security_pinning',
      githubUrl: 'https://github.com/CaoGiaHieu-dev/http_security_pinning',
      installCommand: 'flutter pub add http_security_pinning',
      highlights: ['TLS SPKI SHA-256', 'dio & http', 'iOS SPM', 'Ed25519 Web/WASM'],
      dartSnippet: `import 'package:http_security_pinning/http_security_pinning.dart';

Future<void> sendSecureRequest() async {
  final client = HttpCertificatePinning.createHttpClient(
    allowedPins: [
      'SPKI:r/mIkG3eEpVdm+u/ko/cwxzOMo1bk4TyHIlByibiA5E=',
      'SPKI:4a6cPehI7OG6cuDZka5NDZ7FR8a60d3aitaVQKNV73w=',
    ],
    timeout: const Duration(seconds: 15),
  );

  final request = await client.getUrl(Uri.parse('https://api.domain.com/v1/auth'));
  final response = await request.close();
}`,
    },
    {
      id: 'dynamic-logger',
      name: 'dynamic_logger',
      versionSpec: '^0.5.0',
      pubPoints: '160/160 pub points',
      descriptionVi: 'Thư viện ghi log có cấu trúc siêu nhẹ cho Dart/Flutter với định dạng màu sắc ANSI theo mức độ nghiêm trọng (severity), kiểm soát cắt gọn (truncation) và đặt lại trạng thái cô lập cho kiểm thử (test-isolated state reset).',
      descriptionEn: 'Lightweight structured logger for Dart/Flutter with ANSI severity formatting, truncation controls, and test-isolated state reset.',
      pubDevUrl: 'https://pub.dev/packages/dynamic_logger',
      githubUrl: 'https://github.com/CaoGiaHieu-dev/dynamic_logger',
      installCommand: 'flutter pub add dynamic_logger',
      highlights: ['ANSI Severity', 'Truncation Controls', 'Test-Isolated Reset', 'Zero Bloat'],
      dartSnippet: `import 'package:dynamic_logger/dynamic_logger.dart';

void main() {
  final logger = DynamicLogger(
    tag: 'WalletService',
    level: LogLevel.debug,
  );

  logger.info('Bootstrapping cross-chain balance sync...');
  logger.json({'protocol': 'Li.Fi', 'latencyMs': 2850, 'status': 'ok'});
  logger.error('RPC timeout detected', stackTrace: StackTrace.current);
}`,
    },
  ];

  // Authentic 6-platform flutter-monorepo-codebase verified directly from repository
  readonly monorepoArchitecture: MonorepoArchitecture = {
    name: 'flutter-monorepo-codebase',
    githubUrl: 'https://github.com/CaoGiaHieu-dev/flutter-monorepo-codebase',
    taglineVi: 'Bản mẫu Flutter Monorepo Clean Architecture 6 nền tảng sẵn sàng production · Dart Pub Workspaces & Dependency Injection',
    taglineEn: 'Production-ready 6-platform Clean Architecture Flutter Monorepo template built with Dart Pub Workspaces and Dependency Injection',
    descriptionVi: 'Kiến trúc ứng dụng Flutter quy mô công nghiệp theo mô hình Micro-packages Monorepo kết hợp Clean Architecture, SOLID và hỗ trợ đa hệ State Management (MVVM + Provider và BLoC). Sử dụng Dart native Pub Workspaces cùng bộ công cụ CLI tự động hóa toàn diện.',
    descriptionEn: 'Industrial-scale Flutter architecture built around Micro-packages Monorepo, Clean Architecture, and SOLID principles with dual state management (MVVM + Provider and BLoC). Powered by native Dart Pub Workspaces and an automated developer CLI suite.',
    layers: [
      {
        name: 'Host App Shell',
        path: 'app/',
        roleVi: 'Vỏ ứng dụng chính, lắp ráp và khởi động hệ thống',
        roleEn: 'Main application shell assembling & bootstrapping the app',
        detailsVi: 'Chứa entrypoint (main.dart), quản lý vòng đời khởi động (main_scope.dart), cấu hình đa môi trường Flavors (dev, staging, prod), trung tâm đăng ký DI (injection.dart) và định tuyến GoRouter.',
        detailsEn: 'Entrypoint (main.dart), boot lifecycle (main_scope.dart), multi-flavor configs (dev, staging, prod), central DI registration (injection.dart), and GoRouter assembly.',
        packages: ['app/lib/config', 'app/lib/di', 'app/lib/presentation/navigation', 'app/lib/presentation/providers'],
      },
      {
        name: 'Feature Presentation',
        path: 'packages/features/*',
        roleVi: 'Các gói tính năng độc lập giao tiếp qua Domain UseCases',
        roleEn: 'Independent feature packages communicating through Domain UseCases',
        detailsVi: 'Mỗi tính năng được đóng gói riêng biệt thành micro-package gồm màn hình UI, ViewModel/Cubit và điều phối luồng nội bộ.',
        detailsEn: 'Each feature is isolated into its own micro-package containing UI screens, ViewModels/Cubits, and internal flow orchestration.',
        packages: ['splash', 'onboarding', 'auth', 'dashboard', 'home', 'settings'],
      },
      {
        name: 'Domain Layer',
        path: 'packages/domain/*',
        roleVi: 'Pure Dart — Tuyệt đối 0 phụ thuộc Flutter SDK',
        roleEn: 'Pure Dart — ZERO workspace or Flutter SDK dependencies',
        detailsVi: 'Vòng lõi nghiệp vụ viết hoàn toàn bằng Dart thuần, định nghĩa Result<T>, AppFailure, Entities, BaseUseCase và các Repository contract.',
        detailsEn: 'Innermost business core written in pure Dart, defining Result<T>, AppFailure, BaseEntity, BaseUseCase, and abstract Repository contracts.',
        packages: ['domain_core', 'domain_auth', 'domain_language'],
      },
      {
        name: 'Data Layer',
        path: 'packages/data/*',
        roleVi: 'Triển khai tích hợp API, Drift SQLite và đa tầng Cache',
        roleEn: 'API integrations, Drift SQLite storage & multi-tier caching',
        detailsVi: 'Hiện thực hóa các contract từ Domain, sở hữu CacheDatabase bằng Drift DAO, Dio HTTP client và Retrofit API services.',
        detailsEn: 'Implements Domain repository contracts, owning SQLite CacheDatabase via Drift DAOs, Dio HTTP client, and Retrofit API services.',
        packages: ['data_core', 'data_auth', 'data_language'],
      },
      {
        name: 'Core Infrastructure',
        path: 'packages/core/*',
        roleVi: '11 Micro-packages hạ tầng — Chỉ cơ chế kỹ thuật, không chứa dữ liệu feature',
        roleEn: '11 Shared infrastructure micro-packages — Mechanism only, no feature data',
        detailsVi: 'Cung cấp các cơ chế nền tảng cho toàn workspace: design tokens & l10n, BLoC/Provider base states, DI hub, network + SSL pinning, storage, Drift database, responsive scaling và UI kit.',
        detailsEn: 'Cross-cutting workspace infrastructure: design tokens & l10n, BLoC/Provider state bases, DI hub, network + SSL pinning, storage, Drift database, responsive scaling, and UI kit.',
        packages: [
          'core_base_ui', 'bloc_state_management', 'provider_state_management',
          'core_common', 'core_database', 'core_di', 'core_network',
          'core_notifications', 'core_responsive', 'core_storage', 'core_ui_kit',
        ],
      },
    ],
    tools: [
      {
        name: 'Android 16KB Page Size Compliance',
        command: 'dart tools/android_compliance/check.dart',
        descVi: 'Kiểm tra tính tương thích bộ nhớ trang 16KB bắt buộc cho Android 15+ trên Google Play.',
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
        descVi: 'Sinh mã khung nhanh cho Feature, Domain, Data hoặc Core package mới theo chuẩn Clean Architecture.',
        descEn: 'Scaffolds new Feature, Domain, Data, or Core micro-packages adhering to Clean Architecture.',
        scope: 'Scaffolding',
      },
      {
        name: 'Version Catalog Dependency Sync',
        command: 'dart tools/dependency_sync.dart',
        descVi: 'Đồng bộ toàn bộ phiên bản thư viện trong workspace từ file tập trung pubspec_dependencies.yaml.',
        descEn: 'Synchronizes dependency versions across all packages from central pubspec_dependencies.yaml.',
        scope: 'Version Catalog',
      },
      {
        name: 'Workspace Setup Automation',
        command: 'dart tools/workspace_setup/configure.dart',
        descVi: 'Thiết lập đồng bộ toàn bộ workspace: pub get, build_runner và sinh mã l10n đa nền tảng.',
        descEn: 'Cross-platform one-shot workspace bootstrap: pub get, build_runner, and l10n synthesis.',
        scope: 'Automation',
      },
      {
        name: 'Outdated Package Audit',
        command: 'dart tools/check_outdated.dart',
        descVi: 'Quét tất cả micro-packages trong monorepo để phát hiện các phụ thuộc đã lỗi thời trên pub.dev.',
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

  // Authentic Merged PRs directly from CV
  readonly contributions: OpenSourceContribution[] = [
    {
      id: 'flutter-go-router-builder',
      category: 'flutter',
      repository: 'flutter/packages',
      scope: 'go_router_builder',
      prCountVi: '3 PRs đã merge',
      prCountEn: '3 Merged PRs',
      titleVi: '3 Pull Requests đã merge vào kho chính thức của Google Flutter (go_router_builder)',
      titleEn: '3 Merged PRs to Google\'s official Flutter repository (go_router_builder)',
      descriptionVi: 'Xử lý triệt để lỗi tham số không hợp lệ (invalid parameter handling), lỗi kiểu null-safety trên path/query params và loại bỏ cảnh báo analyzer trong mã được sinh tự động.',
      descriptionEn: 'Fixed invalid parameter handling, null-safety type errors on path/query parameters, and generated analyzer warnings in go_router_builder.',
      url: 'https://github.com/flutter/packages/pulls?q=is%3Apr+author%3ACaoGiaHieu-dev+is%3Amerged',
    },
    {
      id: 'kwado-l10n-mapper',
      category: 'ecosystem',
      repository: 'kwado-tech/l10n_mapper',
      scope: 'l10n_mapper_generator',
      prCountVi: '3 PRs đã merge',
      prCountEn: '3 Merged PRs',
      titleVi: '3 Pull Requests đã merge vào kwado-tech/l10n_mapper',
      titleEn: '3 Merged PRs to kwado-tech/l10n_mapper',
      descriptionVi: 'Cải thiện bộ sinh mã đa ngôn ngữ (localization mapper generator) giúp tự động ánh xạ chuỗi bản dịch an toàn kiểu dữ liệu trong các dự án Flutter quy mô lớn.',
      descriptionEn: 'Enhanced localization code generation for type-safe translation mapping across modular Flutter applications.',
      url: 'https://github.com/kwado-tech/l10n_mapper/pulls?q=is%3Apr+author%3ACaoGiaHieu-dev',
    },
    {
      id: 'flutter-google-cast',
      category: 'ecosystem',
      repository: 'flutter_google_cast',
      scope: 'Upstream Fix',
      prCountVi: 'Đã merge',
      prCountEn: 'Merged PR',
      titleVi: 'Đóng góp bản sửa lỗi upstream cho tính năng streaming Smart TV trên flutter_google_cast',
      titleEn: 'Upstream fix merged into flutter_google_cast for Smart TV streaming',
      descriptionVi: 'Phát hiện và đóng góp bản vá trực tiếp từ quá trình triển khai video streaming lên Smart TV trong dự án Sport News.',
      descriptionEn: 'Identified and upstreamed a production fix discovered while building Smart TV Google Cast video streaming.',
      url: 'https://github.com/CaoGiaHieu-dev/flutter_google_cast',
    },
    {
      id: 'ecosystem-utils',
      category: 'ecosystem',
      repository: 'app_version_update · get_time_ago',
      scope: 'Flutter Ecosystem',
      prCountVi: 'Các PR đã merge',
      prCountEn: 'Merged PRs',
      titleVi: 'Đóng góp mã nguồn đã merge cho app_version_update và get_time_ago',
      titleEn: 'Merged contributions to app_version_update and get_time_ago',
      descriptionVi: 'Cải thiện khả năng kiểm tra cập nhật phiên bản ứng dụng và định dạng mốc thời gian tương đối cho cộng đồng lập trình viên Dart/Flutter.',
      descriptionEn: 'Contributed fixes and improvements to version checking and human-readable relative time formatting utilities used by the Flutter community.',
      url: 'https://github.com/CaoGiaHieu-dev',
    },
  ];
}
