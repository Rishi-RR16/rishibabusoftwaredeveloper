import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
    title: string;
    description: string;
    techStack: string[];
    teamSize: number;
}

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './projects.component.html',
    styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
    projects: Project[] = [
        {
            title: 'BetSmart - Online Betting Simulation Platform',
            description: 'Built a sports betting simulation app with features like live odds, bet slips, wallet system, and real-time updates for events and results.',
            techStack: ['Angular', 'Node.js', 'Express', 'MySQL'],
            teamSize: 3
        },
        {
            title: 'Jewellery ERP',
            description: 'Developed a comprehensive ERP system tailored for jewellery businesses, streamlining inventory, sales, and purchase management. Integrated modules for billing, customer tracking, and gold rate updates.',
            techStack: ['Angular', 'TypeScript', 'REST APIs'],
            teamSize: 5
        }
    ];
}
