import { Injectable, computed, signal } from '@angular/core';

export type Language = 'vi' | 'en';

export interface Translations {
  nav: {
    skills: string;
    experience: string;
    projects: string;
    openSource: string;
    contact: string;
    downloadCv: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    summary: string;
    ctaCv: string;
    ctaContact: string;
    showcaseCaption: string;
    proof1Value: string;
    proof1Label: string;
    proof2Value: string;
    proof2Label: string;
    proof3Value: string;
    proof3Label: string;
    proof4Value: string;
    proof4Label: string;
  };
  skills: {
    title: string;
    meta: string;
    allCategories: string;
  };
  experience: {
    title: string;
    meta: string;
    projectsLabel: string;
  };
  projects: {
    title: string;
    meta: string;
    filterAll: string;
    filterFlutter: string;
    filterAiPersonal: string;
    visitLive: string;
  };
  openSource: {
    title: string;
    meta: string;
    authorLabel: string;
    contributorLabel: string;
    copied: string;
    copy: string;
    viewOnGithub: string;
  };
  architecture: {
    viewRepo: string;
    tabLayers: string;
    tabTree: string;
    tabTools: string;
  };
  education: {
    title: string;
  };
  contact: {
    title: string;
    subtitle: string;
    primaryEmail: string;
    copyEmail: string;
    copied: string;
    openMail: string;
    downloadCv: string;
    githubDesc: string;
    facebookDesc: string;
  };
  footer: {
    rights: string;
    backToTop: string;
    googleVerified: string;
  };
}

const VI_TRANSLATIONS: Translations = {
  nav: {
    skills: 'Kỹ năng',
    experience: 'Kinh nghiệm',
    projects: 'Dự án',
    openSource: 'Mã nguồn mở',
    contact: 'Liên hệ',
    downloadCv: 'CV (PDF)',
  },
  theme: {
    switchToLight: 'Chuyển sang giao diện Sáng',
    switchToDark: 'Chuyển sang giao diện Tối',
  },
  hero: {
    headlinePrefix: 'Mobile Developer với 5+ năm ',
    headlineAccent: 'Flutter & Dart',
    headlineSuffix: ' — kiến trúc modular, SDK và Fintech.',
    summary:
      'Mobile Developer với hơn 5 năm kinh nghiệm Flutter & Dart (6+ năm phát triển phần mềm), chuyên về ứng dụng đa nền tảng, SDK tái sử dụng và kiến trúc module hóa. Đã triển khai thực tế trong lĩnh vực Fintech, Ví điện tử, eKYC ngân hàng (tích hợp vào PGBank & Bac A Bank) và chuyển đổi Add-to-App. Có kinh nghiệm mentoring kỹ sư, tận dụng quy trình phát triển hỗ trợ AI để tăng tốc bàn giao, đồng thời là tác giả các package trên pub.dev và đóng góp vào kho chính thức flutter/packages của Google.',
    ctaCv: 'Xem / Tải CV (PDF)',
    ctaContact: 'Liên hệ',
    showcaseCaption: 'Điểm nhấn thực chiến trong CV',
    proof1Value: '5+ năm',
    proof1Label: 'Flutter & Dart (6+ năm phần mềm)',
    proof2Value: '~70%',
    proof2Label: 'Giảm thời gian tải ví (>10s → ~3s)',
    proof3Value: '160/160',
    proof3Label: 'Pub points · 1.9k+ lượt tải/tháng',
    proof4Value: '90%+',
    proof4Label: 'Mã nguồn dùng chung 4 nền tảng',
  },
  skills: {
    title: 'Kỹ năng chuyên môn',
    meta: '6 nhóm năng lực cốt lõi',
    allCategories: 'Tất cả',
  },
  experience: {
    title: 'Kinh nghiệm làm việc',
    meta: '2019 – Hiện tại',
    projectsLabel: 'Các dự án triển khai tại GMO-Z.com RUNSYSTEM',
  },
  projects: {
    title: 'Dự án Freelance & Cá nhân tiêu biểu',
    meta: 'Đa nền tảng & AI Vibe Coding',
    filterAll: 'Tất cả',
    filterFlutter: 'Flutter',
    filterAiPersonal: 'Cá nhân · AI',
    visitLive: 'Truy cập',
  },
  openSource: {
    title: 'Mã nguồn mở & Đóng góp cộng đồng',
    meta: 'pub.dev · flutter/packages',
    authorLabel: 'Tác giả & Duy trì (Author & Maintainer)',
    contributorLabel: 'Đóng góp Upstream (Merged PRs)',
    copied: 'Đã chép',
    copy: 'Sao chép',
    viewOnGithub: 'Xem trên GitHub',
  },
  architecture: {
    viewRepo: 'Xem Repository',
    tabLayers: '5 tầng kiến trúc',
    tabTree: 'Cây thư mục',
    tabTools: 'Bộ công cụ CLI',
  },
  education: {
    title: 'Học vấn',
  },
  contact: {
    title: 'Liên hệ',
    subtitle: 'Trao đổi trực tiếp qua Email, xem mã nguồn trên GitHub hoặc kết nối qua Facebook.',
    primaryEmail: 'Email',
    copyEmail: 'Sao chép Email',
    copied: 'Đã sao chép',
    openMail: 'Gửi Email',
    downloadCv: 'Tải CV (PDF)',
    githubDesc: 'Kho mã nguồn mở, thư viện pub.dev và lịch sử PR đã merge.',
    facebookDesc: 'Kênh kết nối và trao đổi cá nhân trực tiếp.',
  },
  footer: {
    rights: '© Cao Gia Hiếu (@CaoGiaHieu-dev)',
    backToTop: 'Đầu trang',
    googleVerified: 'Google Search Console',
  },
};

const EN_TRANSLATIONS: Translations = {
  nav: {
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    openSource: 'Open Source',
    contact: 'Contact',
    downloadCv: 'CV (PDF)',
  },
  theme: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  hero: {
    headlinePrefix: 'Mobile Developer with 5+ years of ',
    headlineAccent: 'Flutter & Dart',
    headlineSuffix: ' — modular apps, SDKs & Fintech.',
    summary:
      'Mobile Developer with 5+ years of Flutter & Dart experience (6+ years in software development), specializing in cross-platform applications, reusable SDKs, and modular architectures. Proven delivery across Fintech, Digital Wallets, Banking eKYC (deployed to PGBank & Bac A Bank), and Add-to-App migrations. Experienced in mentoring engineers, leveraging AI-assisted development workflows to accelerate delivery, and actively authoring and contributing to open-source Flutter packages on pub.dev and Google\'s official flutter/packages.',
    ctaCv: 'View / Download CV',
    ctaContact: 'Contact',
    showcaseCaption: 'Selected CV Highlights',
    proof1Value: '5+ yrs',
    proof1Label: 'Flutter & Dart (6+ yrs software dev)',
    proof2Value: '~70%',
    proof2Label: 'Wallet load cut (>10s down to ~3s)',
    proof3Value: '160/160',
    proof3Label: 'Pub points · 1.9k+ monthly downloads',
    proof4Value: '90%+',
    proof4Label: 'Shared Flutter code across 4 platforms',
  },
  skills: {
    title: 'Technical Skills',
    meta: '6 core domains',
    allCategories: 'All',
  },
  experience: {
    title: 'Work Experience',
    meta: '2019 – Present',
    projectsLabel: 'Key Projects Delivered at GMO-Z.com RUNSYSTEM',
  },
  projects: {
    title: 'Selected Freelance & Personal Projects',
    meta: 'Cross-Platform & AI Vibe Coding',
    filterAll: 'All',
    filterFlutter: 'Flutter',
    filterAiPersonal: 'Personal · AI',
    visitLive: 'Visit',
  },
  openSource: {
    title: 'Open Source & Community Contributions',
    meta: 'pub.dev · flutter/packages',
    authorLabel: 'Author & Maintainer',
    contributorLabel: 'Open Source Contributor (Merged PRs)',
    copied: 'Copied',
    copy: 'Copy',
    viewOnGithub: 'View on GitHub',
  },
  architecture: {
    viewRepo: 'View Repository',
    tabLayers: '5-Tier Layers',
    tabTree: 'Folder Tree',
    tabTools: 'CLI Suite',
  },
  education: {
    title: 'Education',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Reach out directly via Gmail, browse open-source code on GitHub, or connect on Facebook.',
    primaryEmail: 'Email',
    copyEmail: 'Copy Email',
    copied: 'Copied',
    openMail: 'Send Email',
    downloadCv: 'Download CV (PDF)',
    githubDesc: 'Open-source repositories, pub.dev packages, and merged PRs.',
    facebookDesc: 'Direct personal profile and messaging channel.',
  },
  footer: {
    rights: '© Cao Gia Hiếu (@CaoGiaHieu-dev)',
    backToTop: 'Back to top',
    googleVerified: 'Google Search Console',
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
