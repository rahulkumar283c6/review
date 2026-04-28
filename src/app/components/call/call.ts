import { Component, OnInit, signal } from '@angular/core'; // 1. signal import kiya
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { io, Socket } from 'socket.io-client';

@Component({
  selector: 'app-call',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './call.html'
})
export class Call implements OnInit {
  socket!: Socket;
  myId: string = '';
  newMessage: string = '';
  
  // 2. messages  Signal 
  messages = signal<{ sender: string, text: string }[]>([]);

  ngOnInit() {
    this.myId = 'User_' + Math.floor(Math.random() * 1000);
    this.socket = io('http://localhost:3000');

    this.socket.on('message', (data: any) => {
      console.log("Signal is updating...");
      
      //Immutable update
      this.messages.update(prev => [ ...prev, {
          sender: data.senderId === this.myId ? 'Me' : 'Someone',
          text: data.text
        }
      ]);
    });
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    const payload = {
      text: this.newMessage,
      senderId: this.myId
      
    };

    this.socket.emit('message', payload);
    this.newMessage = '';
  }
}