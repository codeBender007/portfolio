import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Certification {
  name: string;
  provider: string;
  period: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.component.html',
  styleUrls: ['./certifications.component.scss']
})
export class CertificationsComponent {
  certifications: Certification[] = [
    {
      name: 'Master in DSA with C++',
      provider: 'CodeHelp',
      period: '01/2025 – present',
      description: 'Advanced training in Data Structures and Algorithms using C++',
      icon: '💻'
    },
    {
      name: 'JavaScript Full Stack',
      provider: 'Indian Institute of Computer Science',
      period: '07/2021 – 11/2024',
      description: 'Comprehensive full-stack development course covering Java, Node.js, and Angular.js',
      icon: '🚀'
    },
    {
      name: 'ADCE Certification',
      provider: 'ADCE',
      period: 'Certified',
      description: 'Certified from IICS',
      icon: '🏆'
    }
  ];
}

