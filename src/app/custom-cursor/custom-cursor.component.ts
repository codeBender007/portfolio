import { Component, OnInit, OnDestroy, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  velocityX: number;
  velocityY: number;
  life: number;
  maxLife: number;
}

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './custom-cursor.component.html',
  styleUrls: ['./custom-cursor.component.scss']
})
export class CustomCursorComponent implements OnInit, OnDestroy {
  cursorX: number = 0;
  cursorY: number = 0;
  particles: Particle[] = [];
  isHovering: boolean = false;
  isClicking: boolean = false;
  isMobile: boolean = false;
  
  private animationFrameId: number | null = null;
  private lastParticleTime: number = 0;
  private particleInterval: number = 30; // milliseconds between particles

  constructor(private elementRef: ElementRef) {}

  ngOnInit(): void {
    this.checkMobile();
    if (!this.isMobile) {
      this.startAnimation();
      this.setupHoverListeners();
    }
  }

  ngOnDestroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  checkMobile(): void {
    this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
      || window.innerWidth < 768;
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.isMobile) return;
    
    this.cursorX = event.clientX;
    this.cursorY = event.clientY;

    const currentTime = Date.now();
    if (currentTime - this.lastParticleTime > this.particleInterval) {
      this.createParticle(event.clientX, event.clientY);
      this.lastParticleTime = currentTime;
    }
  }

  @HostListener('document:mousedown', ['$event'])
  onMouseDown(event: MouseEvent): void {
    if (this.isMobile) return;
    this.isClicking = true;
    // Create burst of particles on click
    for (let i = 0; i < 8; i++) {
      this.createParticle(event.clientX, event.clientY, true);
    }
  }

  @HostListener('document:mouseup')
  onMouseUp(): void {
    this.isClicking = false;
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkMobile();
  }

  setupHoverListeners(): void {
    // Use event delegation for better performance
    document.addEventListener('mouseover', (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.matches('a, button, [data-cursor-hover], input, textarea, select')) {
        this.isHovering = true;
      }
    });

    document.addEventListener('mouseout', (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.matches('a, button, [data-cursor-hover], input, textarea, select')) {
        this.isHovering = false;
      }
    });
  }

  createParticle(x: number, y: number, burst: boolean = false): void {
    const particle: Particle = {
      x: x,
      y: y,
      size: Math.random() * 4 + 2,
      opacity: 1,
      velocityX: burst ? (Math.random() - 0.5) * 4 : (Math.random() - 0.5) * 0.5,
      velocityY: burst ? (Math.random() - 0.5) * 4 : (Math.random() - 0.5) * 0.5,
      life: 0,
      maxLife: burst ? 60 : 40
    };

    this.particles.push(particle);

    // Limit particle count for performance
    if (this.particles.length > 50) {
      this.particles.shift();
    }
  }

  startAnimation(): void {
    const animate = () => {
      this.updateParticles();
      this.animationFrameId = requestAnimationFrame(animate);
    };
    animate();
  }

  updateParticles(): void {
    this.particles = this.particles.filter(particle => {
      particle.life++;
      particle.x += particle.velocityX;
      particle.y += particle.velocityY;
      particle.opacity = 1 - (particle.life / particle.maxLife);
      particle.size *= 0.98; // Shrink over time
      
      return particle.life < particle.maxLife;
    });
  }

  getCursorClasses(): string {
    let classes = 'custom-cursor';
    if (this.isHovering) classes += ' hovering';
    if (this.isClicking) classes += ' clicking';
    return classes;
  }
}
