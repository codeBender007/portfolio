import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  icon: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [
    {
      title: 'Programming',
      skills: [
        { name: 'C', icon: '💠' },
        { name: 'C++', icon: '🧩' },
        { name: 'JavaScript', icon: '⚡' },
        { name: 'PHP', icon: '🐘' },
        { name: 'Golang', icon: '🌀' },
        { name: 'Sql', icon: '🛢️' },
      ]
    },
    {
      title: 'Technical Skills',
      skills: [
        { name: 'HTML', icon: '🌐' },
        { name: 'CSS', icon: '🎨' },
        { name: 'React.js', icon: '⚡' },
        { name: 'Node.js', icon: '🟢' },
        { name: 'Express.js', icon: '🅰️' },
        { name: 'MongoDB', icon: '🍃' },
        { name: 'Postgress', icon: '🐘' },
        { name: 'Operating System', icon: '💻' },
        { name: 'Computer Networking', icon: '🌐' },
        { name: 'DBMS', icon: '🗄️' },
        { name: 'Data Structures', icon: '📊' }
      ]
    },
    {
      title: 'Developer Tools',
      skills: [
        { name: 'Eclipse IDE', icon: '🌙' },
        { name: 'VS Code', icon: '💻' },
        { name: 'MongoDB', icon: '🐬' },
        { name: 'Git', icon: '📦' },
        { name: 'GitHub', icon: '🐙' }
      ]
    },
    {
      title: 'Soft Skills',
      skills: [
        { name: 'Leadership', icon: '👔' },
        { name: 'Active Listener', icon: '👂' },
        { name: 'Quick Learner', icon: '🚀' },
        { name: 'Problem Solver', icon: '🧩' }
      ]
    }
  ];
}

