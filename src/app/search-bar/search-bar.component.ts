import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-search-bar',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  inputValue: string = '';

   websites = [
    {title: "Google Classroom", url: "https://wwww.classroom.google.com", description: "Get started with Google Classroom! "},
    {title: "GitHub", url: "https://www.github.com", description: "Github is a proprietary developer platform that lets you create, store, manage, and share your code"},
    {title: "NgFor Tutorial", url: "https://v17.angular.io/tutorial/first-app/first-app-lesson-08", description: "A structural directive that renders a template for each item in a collection"},
    {title: "Google Docs", url: "https://docs.google.com", description: "A platform where you can create, edit, and collaborate with others on document you shared."},
    {title: "Youtube", url: "https://www.youtube.com", description: "Start watching videos to feed your entertainment addiction"},
    {title: "Facebook", url: "https://facebook.com", description: "Connect with friends, family, and other people you know"},
    {title: "W3Schools", url: "https://www.w3schools.com", description: "Well organized and easy to understand Web Development tutorials"},
    {title: "Python", url: "https://www.python.org", description: "Python is a high-level programming language and it is easy to learn"},
  ];
  get filteredWebsites (){
    if (!this.inputValue.trim()){
      return [];
    }
    return this.websites.filter(websites =>
      websites.title.toLowerCase().includes(this.inputValue.toLowerCase()) ||
      websites.description.toLowerCase().includes(this.inputValue.toLowerCase())
    );
  }

}
