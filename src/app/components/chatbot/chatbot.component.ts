import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ transform: 'translateY(20px)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ])
  ]
})
export class ChatbotComponent implements OnInit {
  isChatOpen = false;
  messages: Array<{ sender: string; text: string }> = [];
  userInput: string = '';

  constructor() { }

  ngOnInit(): void {
    this.messages = [
      {
        sender: 'bot',
        text: 'Hello! 👋 Welcome to Leisure X Holidays. How can we help you plan your next adventure today?'
      }
    ];
  }

  toggleChat(): void {
    this.isChatOpen = !this.isChatOpen;
  }

  sendMessage(): void {
    if (this.userInput.trim() === '') return;

    this.messages.push({
      sender: 'user',
      text: this.userInput
    });

    const botResponses = [
      'Great! We have amazing packages for you. Which destination interests you?',
      'That sounds wonderful! Let me check our available packages for you.',
      'I\'d love to help you with that. Visit our Packages page to see all options!',
      'Thanks for your interest! Feel free to explore our Gallery for destination inspiration.',
      'You can also contact our team for a personalized itinerary. What\'s your budget?',
      'Wonderful choice! Would you like to know more about our services?'
    ];

    const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];

    setTimeout(() => {
      this.messages.push({
        sender: 'bot',
        text: randomResponse
      });
    }, 500);

    this.userInput = '';
  }

  handleKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.sendMessage();
    }
  }
}
