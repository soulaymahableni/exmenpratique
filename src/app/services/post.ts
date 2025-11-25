import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Post } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  // pour débuter, on donne une liste locale (utilisée si backend indisponible)
  private postList: Post[] = [
    { id: '1', titre: 'Premier post', contenu: 'détails premier post' },
    { id: '2', titre: 'Deuxième post', contenu: 'détails deuxième post' },
    { id: '3', titre: 'Troisième post', contenu: 'détails troisième post' }
  ];

  // base URL du backend (en dev)
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  // retourne la liste locale (usage possible)
  getLocalPosts(): Observable<Post[]> {
    return of(this.postList);
  }

  // appelle l'API backend GET /postList
  getPostsFromApi(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/postList`);
  }
}
