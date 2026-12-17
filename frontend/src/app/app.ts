import { afterNextRender, Component, Inject, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { ProgressBarModule } from 'primeng/progressbar';
import { AvatarModule } from 'primeng/avatar';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../services/contact.service';
import { CvService } from '../services/cv.service';
import { SeoService } from './core/seo/seo.service';
import { PageKey } from './core/seo/seo.constants';


interface TechStack {
  name: string;
  icon: string;
}

interface Education {
  period: string;
  diploma: string;
  school: string;
  description?: string;
  city: string;
  icon: string;
  type: 'formation' | 'certification';
}

interface Project {
  title: string;
  description: string;
  image?: string;
  tech: TechStack[];
  link_github?: string;
  type: 'personnel' | 'professionnel';
}

interface Service {
  title: string;
  description: string;
  techno: TechStack[];
  icon: string;
}

interface Stat {
  icon: string;
  value: string;
  label: string;
}

interface NavLink {
  label: string;
  anchor: string;
}

interface Skill {
  name: string;
  icon: string;
  level: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    ChipModule,
    ProgressBarModule,
    AvatarModule,
    CardModule,
    TagModule,
    FormsModule,
    ToastModule,
    TranslatePipe
  ],
  providers: [MessageService],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  currentLanguage: 'fr' | 'en' = 'fr';

  constructor(
    private cvService: CvService,
    private contactService: ContactService,
    private messageService: MessageService,
    private translate: TranslateService,
    private seo: SeoService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.translate.addLangs(['fr', 'en']);
    this.translate.setFallbackLang('fr');

    // Langue + SEO déterminés par l'URL (/, /en)
    this.applyRouteLanguage(this.router.url);

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.applyRouteLanguage(e.urlAfterRedirects));

    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        // La langue est désormais portée par l'URL (/, /en) : plus de préférence localStorage.

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light' || savedTheme === 'dark') {
          this.isDarkMode = savedTheme === 'dark';
          document.documentElement.classList.toggle('app-dark', this.isDarkMode);
        }
      });
    }
  }

  isSending = false;
  sendSuccess = false;
  sendError = '';
  menuOpen = false;

  // --- Langue ---
  /** Déduit la langue depuis l'URL et applique tout le SEO (title, canonical, hreflang, OG, JSON-LD). */
  private applyRouteLanguage(url: string): void {
    const lang: PageKey = url.startsWith('/en') ? 'en' : 'fr';
    this.currentLanguage = lang;
    this.translate.use(lang);
    this.seo.apply(lang);
  }

  changeLanguage(language: 'fr' | 'en'): void {
    const target = language === 'en' ? '/en' : '/';
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('language', language);
    }
    if (this.router.url !== target) {
      this.router.navigateByUrl(target);
    } else {
      this.applyRouteLanguage(target);
    }
  }

  // --- Navigation ---
  navLinks: NavLink[] = [
    { label: 'NAV.HOME', anchor: 'accueil' },
    { label: 'NAV.ABOUT', anchor: 'apropos' },
    { label: 'NAV.EDUCATION', anchor: 'formations' },
    { label: 'NAV.SKILLS', anchor: 'competences' },
    { label: 'NAV.PROJECTS', anchor: 'projets' },
    { label: 'NAV.SERVICES', anchor: 'services' }
  ];

  // --- Hero ---
  firstName = 'BOURAIMA';
  lastName = 'Fadyl';
  role = 'HERO.ROLE';
  description = 'HERO.DESCRIPTION';

  techStack: TechStack[] = [
    {
      name: 'Angular',
      icon: 'devicon-angular-plain colored'
    },
    {
      name: 'TypeScript',
      icon: 'devicon-typescript-plain colored'
    },
    {
      name: 'NestJS',
      icon: 'devicon-nestjs-plain colored'
    },
    {
      name: 'express.js',
      icon: 'devicon-express-original'
    },
    {
      name: 'Laravel',
      icon: 'devicon-laravel-original colored'
    },
    {
      name: 'Firebase',
      icon: 'devicon-firebase-plain colored'
    },
    {
      name: 'CI/CD',
      icon: 'devicon-githubactions-plain'
    },
    {
      name: 'MySQL',
      icon: 'devicon-mysql-original colored'
    }
  ];

  stats: Stat[] = [
    {
      icon: 'pi pi-briefcase',
      value: '3+',
      label: 'STATS.YEARS'
    },
    {
      icon: 'pi pi-folder',
      value: '5+',
      label: 'STATS.PROJECTS'
    },
    {
      icon: 'pi pi-heart',
      value: '100%',
      label: 'STATS.SATISFACTION'
    }
  ];

  // --- À propos ---
  aboutTitle = 'ABOUT.TITLE';

  aboutDescription = 'ABOUT.DESCRIPTION';

  aboutPoints: string[] = [
    'ABOUT.POINTS.PASSIONATE',
    'ABOUT.POINTS.LEARNING',
    'ABOUT.POINTS.OPPORTUNITIES'
  ];

  // --- Formation ---
  educations: Education[] = [
    {
      period: '2025',
      diploma: 'EDUCATION.NATIONAL_EXAM.DIPLOMA',
      school: 'EDUCATION.NATIONAL_EXAM.SCHOOL',
      city: 'Porto-Novo, Bénin',
      description: 'EDUCATION.NATIONAL_EXAM.DESCRIPTION',
      icon: 'pi pi-verified',
      type: 'certification'
    },
    {
      period: '2025',
      diploma: 'EDUCATION.BACHELOR.DIPLOMA',
      school: 'EDUCATION.BACHELOR.SCHOOL',
      city: 'Porto-Novo, Bénin',
      description: 'EDUCATION.BACHELOR.DESCRIPTION',
      icon: 'pi pi-graduation-cap',
      type: 'formation'
    },
    {
      period: '2022 — 2025',
      diploma: 'EDUCATION.BACHELOR_PATH.DIPLOMA',
      school: 'EDUCATION.BACHELOR_PATH.SCHOOL',
      city: 'Porto-Novo, Bénin',
      description: 'EDUCATION.BACHELOR_PATH.DESCRIPTION',
      icon: 'pi pi-book',
      type: 'formation'
    },
    {
      period: '2021 — 2022',
      diploma: 'EDUCATION.MAINTENANCE.DIPLOMA',
      school: 'EDUCATION.MAINTENANCE.SCHOOL',
      city: 'Porto-Novo, Bénin',
      description: 'EDUCATION.MAINTENANCE.DESCRIPTION',
      icon: 'pi pi-wrench',
      type: 'formation'
    },
    {
      period: '2021',
      diploma: 'EDUCATION.BACCALAUREAT.DIPLOMA',
      school: 'EDUCATION.BACCALAUREAT.SCHOOL',
      city: 'Parakou, Bénin',
      description: 'EDUCATION.BACCALAUREAT.DESCRIPTION',
      icon: 'pi pi-graduation-cap',
      type: 'formation'
    }
  ];

  // --- Compétences ---
  skills: Skill[] = [
    {
      name: 'Angular',
      icon: 'devicon-angular-plain colored',
      level: 70
    },
    {
      name: 'TypeScript',
      icon: 'devicon-typescript-plain colored',
      level: 70
    },
    {
      name: 'NestJS',
      icon: 'devicon-nestjs-plain colored',
      level: 75
    },
    {
      name: 'express.js',
      icon: 'devicon-express-original',
      level: 75
    },
    {
      name: 'Laravel',
      icon: 'devicon-laravel-original colored',
      level: 70
    },
    {
      name: 'MySQL',
      icon: 'devicon-mysql-original colored',
      level: 70
    },
    {
      name: 'Firebase',
      icon: 'devicon-firebase-plain colored',
      level: 50
    },
    {
      name: 'Docker',
      icon: 'devicon-docker-plain colored',
      level: 40
    },
    {
      name: 'CI/CD',
      icon: 'devicon-githubactions-plain',
      level: 40
    }
  ];

  // --- Projets ---
  projects: Project[] = [
    {
      title: 'PROJECTS.BENIN_TOURISME.TITLE',
      description: 'PROJECTS.BENIN_TOURISME.DESCRIPTION',
      image: 'images/projects/benin.webp',
      tech: [
        {
          name: 'Angular',
          icon: 'devicon-angular-plain colored'
        },
        {
          name: 'PrimeNG',
          icon: 'pi pi-palette'
        },
        {
          name: 'express.js',
          icon: 'devicon-express-original'
        },
        {
          name: 'Prisma',
          icon: 'devicon-prisma-original'
        },
        {
          name: 'MySQL',
          icon: 'devicon-mysql-original colored'
        }
      ],
      link_github: 'https://github.com/Fadyl04/benin-tourism/tree/Fadyl',
      type: 'personnel'
    },
    {
      title: 'PROJECTS.PORTFOLIO.TITLE',
      description: 'PROJECTS.PORTFOLIO.DESCRIPTION',
      image: 'images/projects/profo.webp',
      tech: [
        {
          name: 'Angular',
          icon: 'devicon-angular-plain colored'
        },
        {
          name: 'PrimeNG',
          icon: 'pi pi-palette'
        }
      ],
      link_github: 'https://github.com/Fadyl04/',
      type: 'personnel'
    },
    {
      title: 'PROJECTS.AUTH_FIREBASE.TITLE',
      description: 'PROJECTS.AUTH_FIREBASE.DESCRIPTION',
      image: 'images/projects/firebase-auth.webp',
      tech: [
        {
          name: 'Angular',
          icon: 'devicon-angular-plain colored'
        },
        {
          name: 'Firebase',
          icon: 'devicon-firebase-plain colored'
        }
      ],
      link_github: 'https://github.com/Fadyl04/Auth-Firebase',
      type: 'professionnel'
    },
    {
      title: 'PROJECTS.EQUIPMENT.TITLE',
      description: 'PROJECTS.EQUIPMENT.DESCRIPTION',
      image: 'images/projects/equip.webp',
      tech: [
        {
          name: 'Laravel',
          icon: 'devicon-laravel-original colored'
        },
        {
          name: 'express.js',
          icon: 'devicon-express-original'
        }
      ],
      link_github: 'https://github.com/QualityCorporate/equipment',
      type: 'professionnel'
    },
    {
      title: 'PROJECTS.HELP_DESK.TITLE',
      description: 'PROJECTS.HELP_DESK.DESCRIPTION',
      image: 'images/projects/help.webp',
      tech: [
        {
          name: 'Laravel API',
          icon: 'devicon-laravel-original colored'
        },
        {
          name: 'Angular',
          icon: 'devicon-angular-plain colored'
        },
        {
          name: 'Firebase',
          icon: 'devicon-firebase-plain colored'
        }
      ],
      link_github: 'https://github.com/willybnz/Quality-Help-Desk',
      type: 'professionnel'
    }
  ];

  // --- Services ---
  services: Service[] = [
    {
      title: 'SERVICES.FULL_STACK.TITLE',
      description: 'SERVICES.FULL_STACK.DESCRIPTION',
      icon: 'pi pi-sitemap',
      techno: [
        { name: 'Angular', icon: 'devicon-angular-plain colored' },
        { name: 'NestJS', icon: 'devicon-nestjs-plain colored' },
        { name: 'Laravel', icon: 'devicon-laravel-original colored' },
        { name: 'Express.js', icon: 'devicon-express-original' }
      ]
    },
    {
      title: 'SERVICES.REST_API.TITLE',
      description: 'SERVICES.REST_API.DESCRIPTION',
      icon: 'pi pi-share-alt',
      techno: [
        { name: 'NestJS', icon: 'devicon-nestjs-plain colored' },
        { name: 'Express.js', icon: 'devicon-express-original' },
        { name: 'Laravel', icon: 'devicon-laravel-original colored' }
      ]
    },
    {
      title: 'SERVICES.FIREBASE.TITLE',
      description: 'SERVICES.FIREBASE.DESCRIPTION',
      icon: 'devicon-firebase-plain colored',
      techno: [
        { name: 'Firebase', icon: 'devicon-firebase-plain colored' },
        { name: 'Authentication', icon: 'pi pi-lock' },
        { name: 'Firestore', icon: 'pi pi-database' }
      ]
    },
    {
      title: 'SERVICES.BUG_FIXING.TITLE',
      description: 'SERVICES.BUG_FIXING.DESCRIPTION',
      icon: 'pi pi-wrench',
      techno: [
        { name: 'Angular', icon: 'devicon-angular-plain colored' },
        { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
        { name: 'Laravel', icon: 'devicon-laravel-original colored' },
        { name: 'NestJS', icon: 'devicon-nestjs-plain colored' }
      ]
    },
    {
      title: 'SERVICES.CICD.TITLE',
      description: 'SERVICES.CICD.DESCRIPTION',
      icon: 'pi pi-cloud-upload',
      techno: [
        { name: 'GitHub Actions', icon: 'devicon-githubactions-plain colored' }
      ]
    },
    {
      title: 'SERVICES.SEO.TITLE',
      description: 'SERVICES.SEO.DESCRIPTION',
      icon: 'pi pi-search',
      techno: [
        { name: 'SEO technique', icon: 'pi pi-chart-line' },
        { name: 'Performance Web', icon: 'pi pi-bolt' },
        { name: 'Analytics', icon: 'pi pi-chart-bar' }
      ]
    },
    {
      title: 'SERVICES.MAINTENANCE.TITLE',
      description: 'SERVICES.MAINTENANCE.DESCRIPTION',
      icon: 'pi pi-shield',
      techno: [
        { name: 'Monitoring', icon: 'pi pi-chart-bar' },
        { name: 'Support', icon: 'pi pi-headphones' },
        { name: 'Maintenance', icon: 'pi pi-wrench' }
      ]
    }
  ];

  // --- Contact ---
  contactInfo = {
    email: 'fadylbouraima4@gmail.com',
    phone: '+229 01 51 85 15 25',
    whatsappNumber: '2290151851525',
    location: 'Porto-Novo, Bénin'
  };

  contactForm = {
    name: '',
    email: '',
    message: ''
  };

  openMail(): void {
    window.location.href = `mailto:${this.contactInfo.email}`;
  }

  openWhatsapp(): void {
    const message = encodeURIComponent(
      this.translate.instant('CONTACT.WHATSAPP_MESSAGE')
    );

    window.open(
      `https://wa.me/${this.contactInfo.whatsappNumber}?text=${message}`,
      '_blank'
    );
  }

  sendMessage(): void {
    console.log('========== ENVOI DU MESSAGE : DÉBUT ==========');

    console.log('📋 Données du formulaire :', this.contactForm);
    console.log('📧 Email saisi :', this.contactForm.email);
    console.log('👤 Nom saisi :', this.contactForm.name);
    console.log('💬 Message saisi :', this.contactForm.message);

    this.isSending = true;
    this.sendSuccess = false;
    this.sendError = '';

    console.log('⏳ État isSending :', this.isSending);
    console.log('🚀 Appel du service contactService.sendMessage()...');

    this.contactService.sendMessage(this.contactForm).subscribe({
      next: (response) => {
        console.log('========== RÉPONSE DU SERVEUR : SUCCÈS ==========');
        console.log('✅ Réponse complète du backend :', response);
        console.log('📦 Type de réponse :', typeof response);

        this.isSending = false;
        this.sendSuccess = true;

        console.log('✅ État isSending :', this.isSending);
        console.log('✅ État sendSuccess :', this.sendSuccess);

        this.messageService.add({
          severity: 'success',
          summary: this.translate.instant('CONTACT.SUCCESS'),
          detail: this.translate.instant('CONTACT.SUCCESS_DETAIL'),
          life: 5000
        });

        console.log('🔔 Notification de succès affichée.');

        this.contactForm = {
          name: '',
          email: '',
          message: ''
        };

        console.log('🧹 Formulaire réinitialisé :', this.contactForm);
        console.log('========== ENVOI DU MESSAGE : FIN ==========');
      },

      error: (err) => {
        console.error('========== ERREUR LORS DE L’ENVOI ==========');
        console.error('❌ Erreur complète :', err);
        console.error('📌 Statut HTTP :', err.status);
        console.error('📌 Statut textuel :', err.statusText);
        console.error('📌 Message de l’erreur :', err.message);
        console.error('📦 Corps de la réponse backend :', err.error);
        console.error('📌 URL de la requête :', err.url);

        this.isSending = false;

        this.sendError =
          err.error?.message ||
          this.translate.instant('CONTACT.ERROR_DETAIL');

        console.error('⚠️ Message affiché à l’utilisateur :', this.sendError);

        this.messageService.add({
          severity: 'error',
          summary: this.translate.instant('CONTACT.ERROR'),
          detail: this.sendError,
          life: 5000
        });

        console.log('🔔 Notification d’erreur affichée.');
        console.log('========== ENVOI DU MESSAGE : FIN AVEC ERREUR ==========');
      }
    });
  }

  // --- Footer ---
  footerLinks: NavLink[] = [
    { label: 'NAV.HOME', anchor: 'accueil' },
    { label: 'NAV.ABOUT', anchor: 'apropos' },
    { label: 'NAV.EDUCATION', anchor: 'formations' },
    { label: 'NAV.SKILLS', anchor: 'competences' },
    { label: 'NAV.PROJECTS', anchor: 'projets' },
    { label: 'NAV.SERVICES', anchor: 'services' }
  ];

  socialLinks = {
    github: 'https://github.com/Fadyl04',
    linkedin: 'https://www.linkedin.com/in/fadyl-bouraima-326847234'
  };

  currentYear = new Date().getFullYear();

  isDarkMode = true;

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;

    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.toggle('app-dark', this.isDarkMode);
      localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
    }
  }

  scrollTo(anchor: string): void {
    this.menuOpen = false;

    if (isPlatformBrowser(this.platformId)) {
      document
        .getElementById(anchor)
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  downloadCV(): void {
    console.log('========== TÉLÉCHARGEMENT DU CV : DÉBUT ==========');

    console.log('🌐 Environnement navigateur :', isPlatformBrowser(this.platformId));
    console.log('🌍 Langue actuelle :', this.currentLanguage);

    if (!isPlatformBrowser(this.platformId)) {
      console.warn('⚠️ Téléchargement annulé : exécution hors navigateur.');
      return;
    }

    console.log('🚀 Appel de cvService.download()...');
    console.log('📄 Langue du CV demandée :', this.currentLanguage);

    try {
      this.cvService.download(this.currentLanguage);

      console.log('✅ Méthode cvService.download() appelée avec succès.');
    } catch (error) {
      console.error('❌ Erreur lors du téléchargement du CV :', error);
    }

    console.log('========== TÉLÉCHARGEMENT DU CV : FIN ==========');
  }

}
