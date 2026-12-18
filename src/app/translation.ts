import { Injectable, computed, signal } from '@angular/core';

export type Language = 'vi' | 'en';

export interface Translations {
  nav: {
    experience: string;
    projects: string;
    openSource: string;
    skills: string;
    contact: string;
    downloadCv: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    kicker: string;
    headline: string;
    summary: string;
    ctaExperience: string;
    ctaCv: string;
    ctaContact: string;
    dossierTitle: string;
    dossierCurrent: string;
    dossierFocus: string;
    dossierFocusValue: string;
    dossierOpenSource: string;
    dossierOpenSourceValue: string;
    dossierEducation: string;
    dossierLocation: string;
  };
  experience: {
    kicker: string;
    title: string;
    subtitle: string;
    keyProjectsLabel: string;
    educationTitle: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterFlutter: string;
    filterAiPersonal: string;
    visitLive: string;
  };
  openSource: {
    kicker: string;
    title: string;
    subtitle: string;
    authoredTitle: string;
    viewCode: string;
    openPubDev: string;
    close: string;
    copied: string;
    copy: string;
    mergedTitle: string;
    mergedSubtitle: string;
    filterAll: string;
    filterFlutter: string;
    filterEcosystem: string;
    viewOnGithub: string;
  };
  architecture: {
    kicker: string;
    viewRepo: string;
    tabLayers: string;
    tabTree: string;
    tabTools: string;
    layersHeading: string;
    treeHeading: string;
    toolsHeading: string;
  };
  skills: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryEmail: string;
    availableNote: string;
    copyEmail: string;
    copied: string;
    openMail: string;
    downloadCv: string;
    githubDesc: string;
    facebookDesc: string;
  };
  footer: {
    headline: string;
    locationNote: string;
    sectionsTitle: string;
    channelsTitle: string;
    googleVerified: string;
    rights: string;
    backToTop: string;
  };
}

const VI_TRANSLATIONS: Translations = {
  nav: {
    experience: 'Kinh nghiệm',
    projects: 'Dự án',
    openSource: 'Mã nguồn mở',
    skills: 'Kỹ năng',
    contact: 'Liên hệ',
    downloadCv: 'Tải CV (PDF)',
  },
  theme: {
    switchToLight: 'Chuyển sang giao diện Sáng',
    switchToDark: 'Chuyển sang giao diện Tối',
  },
  hero: {
    kicker: 'Mobile Developer · TP. Hồ Chí Minh, Việt Nam',
    headline: 'Kỹ sư Flutter & Dart chuyên sâu về kiến trúc Modular, SDK và Fintech',
    summary:
      'Mobile Developer với hơn 5 năm kinh nghiệm Flutter & Dart (6+ năm phát triển phần mềm), chuyên xây dựng ứng dụng đa nền tảng, bộ SDK tái sử dụng và kiến trúc module hóa. Đã triển khai thực tế trong lĩnh vực Fintech, Ví điện tử, eKYC ngân hàng (PGBank & Bac A Bank) và chuyển đổi Add-to-App, đồng thời ứng dụng quy trình phát triển hỗ trợ AI và đóng góp tích cực cho pub.dev cùng flutter/packages của Google.',
    ctaExperience: 'Xem kinh nghiệm làm việc',
    ctaCv: 'Xem / Tải CV (PDF)',
    ctaContact: 'Liên hệ trực tiếp',
    dossierTitle: 'Hồ sơ kỹ thuật',
    dossierCurrent: 'Hiện tại',
    dossierFocus: 'Chuyên môn chính',
    dossierFocusValue: 'Fintech, Digital Wallets, Banking eKYC & Add-to-App SDK',
    dossierOpenSource: 'Đóng góp Open Source',
    dossierOpenSourceValue: '2 packages đạt 160/160 pub points · 6+ PRs đã merge (Google flutter/packages)',
    dossierEducation: 'Học vấn',
    dossierLocation: 'Địa điểm',
  },
  experience: {
    kicker: '01. Quá trình làm việc & Học vấn',
    title: 'Kinh nghiệm chuyên môn',
    subtitle:
      'Hơn 6 năm xây dựng hệ thống phần mềm thực tế — từ ví tiền mã hóa đa chuỗi, bộ SDK eKYC cho ngân hàng Việt Nam đến di trú Add-to-App quy mô lớn.',
    keyProjectsLabel: 'Các dự án tiêu biểu tại GMO-Z.com RUNSYSTEM',
    educationTitle: 'Học vấn',
  },
  projects: {
    kicker: '02. Dự án cá nhân & Freelance tiêu biểu',
    title: 'Sản phẩm độc lập & Đa nền tảng',
    subtitle:
      'Các hệ thống đa nền tảng (iOS, Android, Web, Desktop) và dự án cá nhân được phát triển toàn trình bằng Flutter và quy trình AI Vibe Coding.',
    filterAll: 'Tất cả',
    filterFlutter: 'Flutter Đa nền tảng',
    filterAiPersonal: 'AI & Dự án cá nhân',
    visitLive: 'Trải nghiệm trực tiếp',
  },
  openSource: {
    kicker: '03. Mã nguồn mở & Kiến trúc hệ thống',
    title: 'Tác giả Pub.dev & Đóng góp cộng đồng',
    subtitle:
      'Các thư viện đạt điểm tuyệt đối 160/160 trên pub.dev, bản mẫu kiến trúc Monorepo 6 nền tảng và các Pull Request đã được merge vào kho chính thức của Flutter.',
    authoredTitle: 'Thư viện phát hành trên Pub.dev',
    viewCode: 'Xem mã Dart mẫu',
    openPubDev: 'Mở trên pub.dev',
    close: 'Đóng',
    copied: 'Đã sao chép',
    copy: 'Sao chép',
    mergedTitle: 'Đóng góp Upstream (Merged PRs)',
    mergedSubtitle:
      'Các Pull Request đã được duyệt và gộp trực tiếp vào flutter/packages của Google cùng hệ sinh thái mã nguồn mở Flutter.',
    filterAll: 'Tất cả',
    filterFlutter: 'Google Flutter',
    filterEcosystem: 'Hệ sinh thái',
    viewOnGithub: 'Xem trên GitHub',
  },
  architecture: {
    kicker: 'Bản mẫu kiến trúc tiêu biểu',
    viewRepo: 'Xem kho mã nguồn',
    tabLayers: '5 tầng kiến trúc C4',
    tabTree: 'Cây thư mục vật lý',
    tabTools: 'Bộ công cụ CLI',
    layersHeading: 'Phân tách 5 tầng hệ thống (Clean Architecture · Micro-packages)',
    treeHeading: 'Cấu trúc thư mục thực tế của workspace',
    toolsHeading: 'Bộ công cụ dòng lệnh tự động hóa cho kỹ sư',
  },
  skills: {
    kicker: '04. Năng lực kỹ thuật',
    title: 'Hệ sinh thái công nghệ & Kỹ năng',
    subtitle:
      'Từ tối ưu hiệu năng Flutter/Dart, cầu nối Native Android/iOS, bảo mật mạng TLS/SPKI cho đến quy trình phát triển bằng AI Coding Agents và CI/CD tự động.',
  },
  contact: {
    kicker: '05. Kênh liên hệ chính thức',
    title: 'Kết nối với Cao Gia Hiếu',
    subtitle:
      'Sẵn sàng trao đổi về cơ hội hợp tác phát triển ứng dụng di động, tư vấn kiến trúc Flutter/SDK hoặc đóng góp mã nguồn mở.',
    primaryEmail: 'Email công việc chính thức',
    availableNote:
      'Phản hồi nhanh trong vòng 24 giờ làm việc. Bạn có thể gửi email trực tiếp hoặc xem bản CV PDF đầy đủ.',
    copyEmail: 'Sao chép Email',
    copied: 'Đã sao chép',
    openMail: 'Gửi Email',
    downloadCv: 'Tải CV (PDF)',
    githubDesc: 'Kho mã nguồn mở, thư viện pub.dev và lịch sử đóng góp kỹ thuật.',
    facebookDesc: 'Trang cá nhân và kênh trao đổi kết nối trực tiếp.',
  },
  footer: {
    headline:
      'Mobile Developer chuyên sâu về Flutter, Dart, kiến trúc SDK/Monorepo và giải pháp Fintech, Banking eKYC.',
    locationNote: 'TP. Hồ Chí Minh, Việt Nam (UTC+7)',
    sectionsTitle: 'Mục lục',
    channelsTitle: 'Kênh chính thức',
    googleVerified: 'Google Search Console đã xác minh',
    rights: 'Bản quyền thuộc về Cao Gia Hiếu (@CaoGiaHieu-dev).',
    backToTop: 'Về đầu trang',
  },
};

const EN_TRANSLATIONS: Translations = {
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    openSource: 'Open Source',
    skills: 'Skills',
    contact: 'Contact',
    downloadCv: 'Resume (PDF)',
  },
  theme: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  hero: {
    kicker: 'Mobile Developer · Ho Chi Minh City, Vietnam',
    headline: 'Flutter & Dart Engineer crafting modular architectures, SDKs & Fintech apps',
    summary:
      'Mobile Developer with 5+ years of Flutter & Dart experience (6+ years in software development), specializing in cross-platform applications, reusable SDKs, and modular architectures. Proven delivery across Fintech, Digital Wallets, Banking eKYC (deployed to PGBank & Bac A Bank), and Add-to-App migrations — leveraging AI-assisted development workflows and actively contributing to pub.dev and Google\'s official flutter/packages.',
    ctaExperience: 'Explore Experience',
    ctaCv: 'View / Download CV',
    ctaContact: 'Get in Touch',
    dossierTitle: 'Engineering Profile',
    dossierCurrent: 'Current Role',
    dossierFocus: 'Core Domains',
    dossierFocusValue: 'Fintech, Digital Wallets, Banking eKYC & Add-to-App SDKs',
    dossierOpenSource: 'Open Source',
    dossierOpenSourceValue: '2 packages with 160/160 pub points · 6+ merged PRs (Google flutter/packages)',
    dossierEducation: 'Education',
    dossierLocation: 'Location',
  },
  experience: {
    kicker: '01. Career & Education',
    title: 'Work Experience',
    subtitle:
      'Over 6 years delivering production software — from cross-chain crypto wallets and Vietnamese banking eKYC SDKs to large-scale Add-to-App migrations.',
    keyProjectsLabel: 'Key Production Projects at GMO-Z.com RUNSYSTEM',
    educationTitle: 'Education',
  },
  projects: {
    kicker: '02. Selected Freelance & Personal Projects',
    title: 'Independent & Multi-Platform Products',
    subtitle:
      'End-to-end 4-platform Flutter applications, real-time communication systems, and live personal launches built with AI-assisted workflows.',
    filterAll: 'All',
    filterFlutter: 'Flutter Multi-Platform',
    filterAiPersonal: 'AI & Personal',
    visitLive: 'Launch Live',
  },
  openSource: {
    kicker: '03. Open Source & System Architecture',
    title: 'Pub.dev Author & Upstream Contributor',
    subtitle:
      'Perfect 160/160 pub-point libraries, a 6-platform Clean Architecture Monorepo template, and merged PRs to Google\'s official Flutter packages.',
    authoredTitle: 'Published on Pub.dev',
    viewCode: 'View Dart Snippet',
    openPubDev: 'Open on pub.dev',
    close: 'Close',
    copied: 'Copied',
    copy: 'Copy',
    mergedTitle: 'Upstream Contributions (Merged PRs)',
    mergedSubtitle:
      'Merged pull requests accepted into Google\'s official flutter/packages repository and community Flutter libraries.',
    filterAll: 'All',
    filterFlutter: 'Google Flutter',
    filterEcosystem: 'Ecosystem',
    viewOnGithub: 'View on GitHub',
  },
  architecture: {
    kicker: 'Featured Architecture Blueprint',
    viewRepo: 'View Repository',
    tabLayers: '5-Tier C4 Layers',
    tabTree: 'Physical Folder Tree',
    tabTools: 'Developer CLI Suite',
    layersHeading: '5-Tier System Decomposition (Clean Architecture · Micro-packages)',
    treeHeading: 'Exact Workspace Directory Structure',
    toolsHeading: 'Command-Line Automation Toolset',
  },
  skills: {
    kicker: '04. Technical Capabilities',
    title: 'Technology Stack & Engineering Skills',
    subtitle:
      'Spanning Flutter & Dart optimization, Native Android/iOS bridges, TLS/SPKI security, AI-assisted coding workflows, and automated CI/CD.',
  },
  contact: {
    kicker: '05. Official Channels',
    title: 'Contact Cao Gia Hiếu',
    subtitle:
      'Open to discussing senior Flutter engineering roles, modular SDK architecture consulting, and open-source collaboration.',
    primaryEmail: 'Primary Work Email',
    availableNote:
      'Typically responds within 24 hours on business days. Feel free to email directly or download the full PDF resume.',
    copyEmail: 'Copy Email',
    copied: 'Copied',
    openMail: 'Send Email',
    downloadCv: 'Download CV (PDF)',
    githubDesc: 'Open-source repositories, pub.dev packages, and upstream PR history.',
    facebookDesc: 'Personal profile and direct networking channel.',
  },
  footer: {
    headline:
      'Mobile Developer specializing in Flutter, Dart, modular SDK/Monorepo architectures, Fintech, and Banking eKYC.',
    locationNote: 'Ho Chi Minh City, Vietnam (UTC+7)',
    sectionsTitle: 'Sections',
    channelsTitle: 'Official Channels',
    googleVerified: 'Google Search Console Verified',
    rights: 'All rights reserved by Cao Gia Hiếu (@CaoGiaHieu-dev).',
    backToTop: 'Back to top',
  },
};

@Injectable({
  providedIn: 'root',
})
export class Translation {
  readonly lang = signal<Language>(this.getInitialLanguage());
  readonly t = computed(() => (this.lang() === 'vi' ? VI_TRANSLATIONS : EN_TRANSLATIONS));

  setLang(newLang: Language): void {
    this.lang.set(newLang);
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('user_lang', newLang);
      } catch {
        // Ignore storage errors
      }
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLang;
    }
  }

  private getInitialLanguage(): Language {
    if (typeof localStorage !== 'undefined') {
      try {
        const stored = localStorage.getItem('user_lang');
        if (stored === 'vi' || stored === 'en') {
          return stored;
        }
      } catch {
        // Ignore storage errors
      }
    }
    return this.detectBrowserLanguage();
  }

  private detectBrowserLanguage(): Language {
    if (typeof navigator !== 'undefined') {
      const languages = navigator.languages || [navigator.language || ''];
      for (const lang of languages) {
        if (!lang) continue;
        const normalized = lang.toLowerCase();
        if (normalized.startsWith('vi')) return 'vi';
        if (normalized.startsWith('en')) return 'en';
      }
    }
    return 'vi';
  }
}
