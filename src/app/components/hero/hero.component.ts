import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './hero.component.html',
    styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit {
    roles = ['Full Stack Developer', 'Angular Developer', 'Python Enthusiast'];
    currentRole = '';
    roleIndex = 0;
    charIndex = 0;
    isDeleting = false;

    ngOnInit(): void {
        this.typeRole();
    }

    private typeRole(): void {
        const currentFullRole = this.roles[this.roleIndex];

        if (this.isDeleting) {
            this.currentRole = currentFullRole.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.currentRole = currentFullRole.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.isDeleting ? 50 : 100;

        if (!this.isDeleting && this.charIndex === currentFullRole.length) {
            typeSpeed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.roleIndex = (this.roleIndex + 1) % this.roles.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.typeRole(), typeSpeed);
    }
}
