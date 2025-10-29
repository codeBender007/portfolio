import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

interface QuickLink {
  label: string;
  link: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  
  name = 'MOHD Adnan';
  email = 'codebending@gmail.com';
  phone = '+91 7290800913';
  location = 'Delhi, India';
  locationUrl = 'https://www.google.com/maps/place/Delhi,+India';
  
  socialLinks: SocialLink[] = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mohd-adnan0/',
      icon: 'linkedin'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/codebender007',
      icon: 'github'
    }
  ];

  quickLinks: QuickLink[] = [
    { label: 'Home', link: '#home' },
    { label: 'Skills', link: '#skills' },
    { label: 'Education', link: '#education' },
    { label: 'Projects', link: '#projects' },
    { label: 'Achievements', link: '#achievements' },
    { label: 'Contact', link: '#contact' }
  ];

  scrollToSection(link: string): void {
    const element = document.querySelector(link);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

