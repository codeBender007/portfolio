import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  link?: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactInfo: ContactInfo[] = [
    {
      icon: '📧',
      label: 'Email',
      value: 'codebending007@gmail.com',
      link: 'mailto:codebending007@gmail.com'
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '+91 7290800913',
      link: 'tel:+917290800913'
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Delhi, India',
      link: 'https://www.google.com/maps/place/Delhi,+India'
    }
  ];

  socialLinks = [
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://www.linkedin.com/in/mohd-adnan0/',
      color: '#0077b5'
    },
    {
      name: 'GitHub',
      icon: '💻',
      url: 'https://github.com/codebender007',
      color: '#333'
    },
    // {
    //   name: 'LeetCode',
    //   icon: '🧩',
    //   url: 'https://leetcode.com/u/sarikansari_01/',
    //   color: '#ffa116'
    // }
  ];
}

