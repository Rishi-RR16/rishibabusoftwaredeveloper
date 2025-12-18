import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit(): void {
    // Create mailto link
    const subject = encodeURIComponent(`Portfolio Contact from ${this.formData.name}`);
    const body = encodeURIComponent(`Name: ${this.formData.name}\nEmail: ${this.formData.email}\n\nMessage:\n${this.formData.message}`);
    window.location.href = `mailto:rishibabusoftwaredeveloper@gmail.com?subject=${subject}&body=${body}`;
  }
}
