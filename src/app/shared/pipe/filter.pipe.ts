import { Pipe, PipeTransform } from '@angular/core';
import { IPlayer } from '../model/player';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(arr: IPlayer[], searchedVal: string): IPlayer[] {
   if(!searchedVal){
    return arr
   }
   if(!arr){
    return   []
   }
   let filterArr = arr.filter(p=>(p.role.concat(p.name).concat(p.role)).toLowerCase().includes(searchedVal.toLowerCase()))
   return filterArr
  }
  
}
