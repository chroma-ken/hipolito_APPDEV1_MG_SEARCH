import { Routes } from '@angular/router';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { SearchResultComponent } from './search-result/search-result.component';

export const routes: Routes = [
    {path: '', redirectTo: 'search-bar', pathMatch: 'full'},
    {path: 'searchbar', component:SearchBarComponent},
    {path: 'searchresult', component:SearchResultComponent}
];
