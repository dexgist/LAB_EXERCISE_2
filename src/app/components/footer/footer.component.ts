import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>About DexShop</h3>
          <p>Your one-stop e-commerce destination for quality products at great prices.</p>
        </div>

        <div class="footer-section">
          <h3>Contact Us</h3>
          <p>📧 Email: <a href="mailto:support@dexshop.com">support@dexshop.com</a></p>
          <p>📞 Phone: <a href="tel:+1234567890">+1 (234) 567-890</a></p>
          <button (click)="showContactForm = !showContactForm" class="link-btn">Contact Form</button>

          <div *ngIf="showContactForm" class="contact-form">
            <input type="text" placeholder="Your Name" [(ngModel)]="contactForm.name" />
            <input type="email" placeholder="Your Email" [(ngModel)]="contactForm.email" />
            <textarea placeholder="Your Message" [(ngModel)]="contactForm.message"></textarea>
            <button (click)="submitContact()" class="submit-btn">Send</button>
          </div>
        </div>

        <div class="footer-section">
          <h3>Return Policy</h3>
          <p>30-day money-back guarantee on all purchases. Simply return items in original condition.</p>
          <button (click)="showPolicy = true" class="link-btn">Read Full Policy</button>
        </div>

        <div class="footer-section">
          <h3>Track Order</h3>
          <p><a routerLink="/track-order">Enter order number to track package</a></p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2024 DexShop. All rights reserved.</p>
      </div>

      <div *ngIf="showPolicy" class="modal-overlay" (click)="showPolicy = false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <h2>Return Policy</h2>
          <ul>
            <li>Returns accepted within 30 days</li>
            <li>Items must be in original condition</li>
            <li>Original packaging required</li>
            <li>Refunds processed within 5-7 business days</li>
            <li>Contact support@dexshop.com to initiate</li>
          </ul>
          <button (click)="showPolicy = false" class="close-btn">Close</button>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #333;
      color: white;
      margin-top: 4rem;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .footer-section h3 {
      color: #667eea;
      margin-top: 0;
    }

    .footer-section a {
      color: #a0aec0;
    }

    .link-btn {
      background: none;
      border: none;
      color: #a0aec0;
      cursor: pointer;
      text-decoration: underline;
      font-size: 1rem;
      padding: 0;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 1rem;
    }

    .contact-form input,
    .contact-form textarea {
      padding: 0.5rem;
      border: none;
      border-radius: 4px;
      font-family: inherit;
    }

    .submit-btn {
      background: #667eea;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
    }

    .footer-bottom {
      background: #222;
      padding: 1.5rem;
      text-align: center;
      border-top: 1px solid #444;
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      color: black;
      padding: 2rem;
      border-radius: 8px;
      max-width: 500px;
      max-height: 80vh;
      overflow-y: auto;
    }

    .modal-content h2 {
      margin-top: 0;
    }

    .modal-content ul {
      padding-left: 1.5rem;
    }

    .close-btn {
      background: #667eea;
      color: white;
      border: none;
      padding: 0.5rem 1.5rem;
      border-radius: 4px;
      cursor: pointer;
      margin-top: 1rem;
    }
  `]
})
export class FooterComponent {
  showPolicy = false;
  showContactForm = false;
  contactForm = { name: '', email: '', message: '' };

  submitContact(): void {
    if (this.contactForm.name && this.contactForm.email && this.contactForm.message) {
      alert('Thank you! We will contact you soon.');
      this.contactForm = { name: '', email: '', message: '' };
      this.showContactForm = false;
    }
  }
}
