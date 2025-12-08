import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SuggestionService } from '../services/suggestion.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.component.html'
})
export class SuggestionsListComponent implements OnInit {

  suggestions: Suggestion[] = [];

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.suggestions = this.suggestionService.getAll();
  }

  goToDetails(id: number) {
    this.router.navigate([id], { relativeTo: this.router.routerState.root.firstChild });
  }
}
