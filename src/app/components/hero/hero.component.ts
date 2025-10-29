import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  name = 'MOHD ADNAN';
  firstName = 'ADNAN';
  title = 'Software Developer';
  email = 'codebending007@gmail.com';
  phone = '+91 7290800913';
  location = 'Delhi, India';
  
  roles = ['Full-Stack Developer', 'JavaScript Expert', 'Node Developer', 'Problem Solver'];
  currentRoleIndex = 0;
  currentRole = this.roles[0];
  
  stats = [
    { number: '70+', label: 'LeetCode Problems' },
    { number: '100+', label: 'HackerBlocks Challenges' },
    { number: '2+', label: 'Years Experience' }
  ];

  techStack = ['JavaScript', 'Node.js', 'React.js', 'MongoDB', 'TypeScript', 'Git'];
  
  socialLinks = [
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

  ngOnInit() {
    this.rotateRoles();
  }

  rotateRoles() {
    setInterval(() => {
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      this.currentRole = this.roles[this.currentRoleIndex];
    }, 3000);
  }

  scrollToContact() {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToProjects() {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

