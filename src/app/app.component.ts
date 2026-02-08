import { Component } from '@angular/core';
import { IPlayer } from './shared/model/player';
import { PlayerArr } from './shared/consts/players';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'coustomDirective';
  searchedArr!: string;
  searchedOption:string= ' By Team';
  optionArr:string[]=['By Team', 'By Name','By Role']
   newPlayesArr : Array<IPlayer>=PlayerArr
   title1: string= 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque omnis excepturi, quibusdam quae inventore repudiandae nulla minima recusandae exercitationem reprehenderit.'
    title2: string= 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque omnis excepturi, quibusdam quae inventore repudiandae nulla minima recusandae exercitationem reprehenderit.'
  user = {
  name: 'varsha',
  salary: 55000,
  bonus: 5000,
  joinDate: new Date('2022-06-15'),
  lastLogin: new Date(),
  performance: 0.87,
  department: 'angular development',
  country: 'India'
};
}
