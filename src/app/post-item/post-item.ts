import { Component, Input } from '@angular/core';
import { Post } from '../models/post';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-item',
  imports: [CommonModule],
  templateUrl: './post-item.html',
  styleUrl: './post-item.css',
})
export class PostItem {
 @Input() post!: Post;
}
