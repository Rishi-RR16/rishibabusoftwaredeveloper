import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavItem {
  label: string;
  icon: string;
  sectionId: string;
}

@Component({
  selector: 'app-mobile-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mobile-nav.component.html',
  styleUrls: ['./mobile-nav.component.css']
})
export class MobileNavComponent {
  isOpen = false;

  navItems: NavItem[] = [
    { label: 'Home', icon: 'home', sectionId: 'home' },
    { label: 'About', icon: 'user', sectionId: 'about' },
    { label: 'Skills', icon: 'code', sectionId: 'skills' },
    { label: 'Projects', icon: 'briefcase', sectionId: 'projects' },
    { label: 'Contact', icon: 'mail', sectionId: 'contact' }
  ];

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }

  navigateTo(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      window.history.pushState(null, '', `#${sectionId}`);
      element.scrollIntoView({ behavior: 'smooth' });
      this.isOpen = false; // Close menu after navigation
    }
  }

  getItemStyle(index: number): any {
    if (!this.isOpen) {
      return {
        transform: 'scale(0)',
        opacity: 0
      };
    }

    const radius = 120; // Distance from center button
    const totalItems = this.navItems.length;
    // Quarter-circle: spread items from 0° (right) to 90° (up)
    // This creates an arc going upward and to the left from bottom-right
    const startAngle = 0; // Start from right (0 degrees)
    const endAngle = 90; // End at top (90 degrees)
    const angleRange = endAngle - startAngle;
    const angleStep = angleRange / (totalItems - 1);
    const angle = startAngle + (index * angleStep);
    const radian = (angle * Math.PI) / 180;

    // For bottom-right positioning, we need negative x and negative y
    const x = -radius * Math.cos(radian); // Negative to go left
    const y = -radius * Math.sin(radian); // Negative to go up

    return {
      transform: `translate(${x}px, ${y}px) scale(1)`,
      opacity: 1,
      transitionDelay: `${index * 50}ms`
    };
  }
}
