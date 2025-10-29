import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  goal: string;
  techStack: string[];
  features: string[];
  icon: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  activatedProjects: Set<number> = new Set();

  projects: Project[] = [
    {
      title: 'Threads – Real-Time Chat Application',
      description:
        'A modern real-time web chat application built using the MERN stack, enabling seamless and instant communication between users.',
      goal:
        'To create a secure, scalable, and user-friendly chat platform that supports one-to-one and group conversations with real-time updates.',
      techStack: [
        'MongoDB',
        'Express.js',
        'React.js',
        'Node.js',
        'Socket.io',
        'JWT',
        'Redux Toolkit',
        'Tailwind CSS',
        'Axios'
      ],
      features: [
        '🔐 Secure authentication and authorization using JWT',
        '💬 Real-time messaging powered by Socket.io',
        '👥 Supports private and group chats with live typing indicators',
        '📱 Responsive and modern UI built with Tailwind CSS',
        '📤 Persistent message storage using MongoDB',
        '⚡ Optimized API performance with Express.js and Node.js',
        '🧠 State management handled efficiently via Redux Toolkit',
        '🧩 Modular architecture for scalability and maintainability'
      ],
      icon: '💬'
    },
    {
      title: 'ShopEase – Full-Stack E-Commerce Platform',
      description:
        'A feature-rich online shopping platform developed using the MERN stack, designed to provide a smooth and secure buying experience for users and easy management for admins.',
      goal:
        'To build a scalable and interactive e-commerce platform with user authentication, product management, and secure payment integration.',
      techStack: [
        'MongoDB',
        'Express.js',
        'React.js',
        'Node.js',
        'JWT',
        'Redux Toolkit',
        'Tailwind CSS',
        'Stripe',
        'Cloudinary',
        'Axios'
      ],
      features: [
        '🛍️ User authentication with JWT and role-based access control',
        '🧾 Product catalog with search, filters, and category management',
        '🛒 Add-to-cart, wishlist, and checkout functionality',
        '💳 Secure online payments integrated with Stripe',
        '🧑‍💼 Admin dashboard for managing products, orders, and users',
        '☁️ Cloudinary integration for product image uploads and optimization',
        '📦 Order tracking and email notifications',
        '📱 Fully responsive and optimized user interface'
      ],
      icon: '🛍️'
    }
  ];
  
  

  activateProject(index: number): void {
    this.activatedProjects.add(index);
  }

  isProjectActivated(index: number): boolean {
    return this.activatedProjects.has(index);
  }
}

