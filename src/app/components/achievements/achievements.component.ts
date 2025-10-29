import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Achievement {
  title: string;
  description: string;
  icon: string;
  category: string;
}

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.scss']
})
export class AchievementsComponent {
  achievements: Achievement[] = [
    {
      title: 'LeetCode Problem Solver',
      description: 'Solved 70+ Data Structures and Algorithms problems on LeetCode, improving problem-solving and coding efficiency',
      icon: '🧩',
      category: 'Coding'
    },
    {
      title: 'Vice President - Sports Club',
      description: 'Vice President of Sports club in IILM College of Engineering and Technology Greater Noida',
      icon: '👔',
      category: 'Leadership'
    },
    {
      title: 'District-Level Cricket',
      description: 'Represented at the District-Level Cricket Tournament, multiple local and inter-college cricket tournaments showcasing teamwork, discipline, and sportsmanship',
      icon: '🏏',
      category: 'Sports'
    }
  ];
}

