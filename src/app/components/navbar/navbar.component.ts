import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
    isScrolled = false;
    activeSection = 'home';

    ngOnInit(): void {
        // Check if there's a hash in the URL on initial load
        const hash = window.location.hash.substring(1);
        if (hash) {
            setTimeout(() => {
                this.scrollToSection(hash);
            }, 100);
        }
        this.updateActiveSection();
    }

    @HostListener('window:scroll', [])
    onWindowScroll(): void {
        this.isScrolled = window.scrollY > 50;
        this.updateActiveSection();
    }

    scrollToSection(sectionId: string): void {
        const element = document.getElementById(sectionId);
        if (element) {
            // Update URL hash
            window.history.pushState(null, '', `#${sectionId}`);
            this.activeSection = sectionId;
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    private updateActiveSection(): void {
        const sections = ['home', 'about', 'skills', 'projects', 'contact'];
        const scrollPosition = window.scrollY + 100;

        for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
                const offsetTop = element.offsetTop;
                const offsetHeight = element.offsetHeight;

                if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                    if (this.activeSection !== section) {
                        this.activeSection = section;
                        // Update URL hash without triggering scroll
                        window.history.replaceState(null, '', `#${section}`);
                    }
                    break;
                }
            }
        }
    }
}
