import { Injectable } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  private suggestions: Suggestion[] = [
    { id: 1, title: 'Suggestion 1', description: 'Détails de la suggestion 1', category: 'Tech', date: new Date('2025-01-01'), status: 'open', likes: 5 },
    { id: 2, title: 'Suggestion 2', description: 'Détails de la suggestion 2', category: 'Business', date: new Date('2025-02-15'), status: 'closed', likes: 3 },
    { id: 3, title: 'Suggestion 3', description: 'Détails de la suggestion 3', category: 'Health', date: new Date('2025-03-10'), status: 'open' }
  ];

  constructor() {}

  getAll(): Suggestion[] {
    return this.suggestions;
  }

  getById(id: number): Suggestion | undefined {
    return this.suggestions.find(s => s.id === id);
  }
}
