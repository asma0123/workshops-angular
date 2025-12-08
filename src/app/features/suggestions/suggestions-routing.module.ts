import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuggestionsListComponent } from './suggestions-list/suggestions-list.component';
import { SuggestionDetailComponent } from './suggestion-detail/suggestion-detail.component';

const routes: Routes = [
  { path: '', component: SuggestionsListComponent },
  { path: ':id', component: SuggestionDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuggestionsRoutingModule { }
