import { Component, OnInit } from '@angular/core';
import { PostService } from '../services/post';
import { Post } from '../models/post';
import { PostItem } from '../post-item/post-item';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-post-list',
  imports: [CommonModule, PostItem],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList implements OnInit{
posts: Post[] = [];

  constructor(private postService: PostService) {}

  ngOnInit(): void {
   
    this.postService.getPostsFromApi().subscribe({
      next: data => this.posts = data,
      error: () => this.postService.getLocalPosts().subscribe(p => this.posts = p)
    });
  }
}
