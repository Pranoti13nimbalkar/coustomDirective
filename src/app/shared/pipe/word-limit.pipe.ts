import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'wordLimit'
})
export class WordLimitPipe implements PipeTransform {

  transform(value: string, limit: 10): string {
    return value.split(' ').slice(0, limit).join(' ') + '....'
  }

}
