import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
    name: string;
    icon: string;
}

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './skills.component.html',
    styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
    skills: Skill[] = [
        { name: 'Java', icon: 'bi-cup-hot-fill' },
        { name: 'HTML', icon: 'bi-filetype-html' },
        { name: 'CSS', icon: 'bi-filetype-css' },
        { name: 'JavaScript', icon: 'bi-filetype-js' },
        { name: 'TypeScript', icon: 'bi-filetype-tsx' },
        { name: 'Angular', icon: 'bi-code-slash' },
        { name: 'React', icon: 'bi-react' },
        { name: 'Node.js', icon: 'bi-node-plus-fill' },
        { name: 'SQL', icon: 'bi-database-fill' },
        { name: 'Spring Boot', icon: 'bi-flower1' },
        { name: 'REST APIs', icon: 'bi-cloud-arrow-up-fill' },
        { name: 'Git', icon: 'bi-git' }
    ];

    visibleSkills: boolean[] = [];

    ngOnInit(): void {
        this.visibleSkills = new Array(this.skills.length).fill(false);
        this.checkSkillsVisibility();
    }

    @HostListener('window:scroll', [])
    onWindowScroll(): void {
        this.checkSkillsVisibility();
    }

    private checkSkillsVisibility(): void {
        const skillsSection = document.getElementById('skills');
        if (skillsSection) {
            const rect = skillsSection.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

            if (isVisible && !this.visibleSkills.some(v => v)) {
                this.skills.forEach((_, index) => {
                    setTimeout(() => {
                        this.visibleSkills[index] = true;
                    }, index * 100);
                });
            }
        }
    }
}
