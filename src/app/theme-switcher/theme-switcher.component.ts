import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, Theme } from '../services/theme.service';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './theme-switcher.component.html',
  styleUrls: ['./theme-switcher.component.scss']
})
export class ThemeSwitcherComponent {
  themeService = inject(ThemeService);
  isOpen = false;

  themes: { name: Theme; label: string; colors: string[] }[] = [
    // { name: 'dark', label: 'Dark Wave', colors: ['#06b6d4', '#3b82f6', '#8b5cf6'] },
    { name: 'cyan', label: 'Cyan Wave', colors: ['#06b6d4', '#3b82f6', '#8b5cf6'] },
    { name: 'purple', label: 'Purple Dream', colors: ['#8b5cf6', '#7c3aed', '#a78bfa'] },
    { name: 'blue', label: 'Ocean Blue', colors: ['#3b82f6', '#2563eb', '#60a5fa'] },
    { name: 'green', label: 'Forest Green', colors: ['#10b981', '#059669', '#34d399'] },
    { name: 'orange', label: 'Sunset Orange', colors: ['#f97316', '#ea580c', '#fb923c'] },
    { name: 'pink', label: 'Rose Pink', colors: ['#ec4899', '#db2777', '#f472b6'] }
  ];

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }

  selectTheme(theme: Theme): void {
    this.themeService.setTheme(theme);
    this.isOpen = false;
  }

  isCurrentTheme(theme: Theme): boolean {
    return this.themeService.currentTheme() === theme;
  }
}
