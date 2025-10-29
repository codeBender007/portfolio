import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'cyan' | 'purple' | 'blue' | 'green' | 'orange' | 'pink';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'portfolio-theme';
  
  currentTheme = signal<Theme>('cyan');
  
  themes: Record<Theme, ThemeColors> = {
    cyan: {
      primary: '#06b6d4',
      secondary: '#3b82f6',
      accent: '#8b5cf6',
      glow: 'rgba(6, 182, 212, 0.4)'
    },
    purple: {
      primary: '#8b5cf6',
      secondary: '#7c3aed',
      accent: '#a78bfa',
      glow: 'rgba(139, 92, 246, 0.4)'
    },
    blue: {
      primary: '#3b82f6',
      secondary: '#2563eb',
      accent: '#60a5fa',
      glow: 'rgba(59, 130, 246, 0.4)'
    },
    green: {
      primary: '#10b981',
      secondary: '#059669',
      accent: '#34d399',
      glow: 'rgba(16, 185, 129, 0.4)'
    },
    orange: {
      primary: '#f97316',
      secondary: '#ea580c',
      accent: '#fb923c',
      glow: 'rgba(249, 115, 22, 0.4)'
    },
    pink: {
      primary: '#ec4899',
      secondary: '#db2777',
      accent: '#f472b6',
      glow: 'rgba(236, 72, 153, 0.4)'
    }
  };

  constructor() {
    // Load saved theme
    this.loadTheme();
    
    // Apply theme whenever it changes
    effect(() => {
      this.applyTheme(this.currentTheme());
    });
  }

  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    localStorage.setItem(this.STORAGE_KEY, theme);
  }

  private loadTheme(): void {
    const savedTheme = localStorage.getItem(this.STORAGE_KEY) as Theme;
    if (savedTheme && this.themes[savedTheme]) {
      this.currentTheme.set(savedTheme);
    }
  }

  private applyTheme(theme: Theme): void {
    const colors = this.themes[theme];
    const root = document.documentElement;
    
    root.style.setProperty('--theme-primary', colors.primary);
    root.style.setProperty('--theme-secondary', colors.secondary);
    root.style.setProperty('--theme-accent', colors.accent);
    root.style.setProperty('--theme-glow', colors.glow);
    
    // Update gradient
    root.style.setProperty(
      '--theme-gradient',
      `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
    );
    
    // Update gradient horizontal
    root.style.setProperty(
      '--theme-gradient-horizontal',
      `linear-gradient(90deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
    );
    
    // Update gradient flow
    root.style.setProperty(
      '--theme-gradient-flow',
      `linear-gradient(120deg, ${colors.primary} 0%, ${colors.secondary} 25%, ${colors.accent} 50%, ${colors.primary} 75%, ${colors.secondary} 100%)`
    );

    // Update border colors based on primary color
    const primaryRgb = this.hexToRgb(colors.primary);
    root.style.setProperty('--border-primary', `rgba(${primaryRgb}, 0.3)`);
    root.style.setProperty('--border-hover', `rgba(${primaryRgb}, 0.6)`);
  }

  private hexToRgb(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      const r = parseInt(result[1], 16);
      const g = parseInt(result[2], 16);
      const b = parseInt(result[3], 16);
      return `${r}, ${g}, ${b}`;
    }
    return '6, 182, 212'; // fallback to cyan
  }

  getAvailableThemes(): Theme[] {
    return Object.keys(this.themes) as Theme[];
  }
}
