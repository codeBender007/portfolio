import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  icon: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  educationList: Education[] = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Mewar group of Institutions',
      location: 'College in Ghaziabad, India',
      period: '06/2023 – 06/2025',
      icon: '🎓'
    },
    {
      degree: 'Higher Secondary School',
      institution: 'Sarvodaya Bal Vidyalaya, Jafrabad',
      location: 'Delhi, India',
      period: '05/2020 – 05/2021',
      icon: '📚'
    },
    {
      degree: 'High School',
      institution: 'Sarvodaya Bal Vidyalaya, Jafrabad',
      location: 'Delhi, India',
      period: '05/2018 – 05/2019',
      icon: '🏫'
    }
  ];
}

