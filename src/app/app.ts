import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomCursorComponent } from './custom-cursor/custom-cursor.component';
import { ThemeSwitcherComponent } from './theme-switcher/theme-switcher.component';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { SkillsComponent } from './components/skills/skills.component';
import { EducationComponent } from './components/education/education.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { AchievementsComponent } from './components/achievements/achievements.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    CustomCursorComponent, 
    ThemeSwitcherComponent, 
    CommonModule,
    HeaderComponent,
    HeroComponent,
    SkillsComponent,
    EducationComponent,
    ProjectsComponent,
    CertificationsComponent,
    AchievementsComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Mohd Adnan - Software Developer');
}
