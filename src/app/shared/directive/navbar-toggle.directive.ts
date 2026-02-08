import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appNavbarToggle]'
})
export class NavbarToggleDirective {
isOPenMenu :boolean=false
  constructor(private _eleREf: ElementRef,
    private _rendere: Renderer2
  ) { }


  @HostListener('click')
    onclick(){
      this.isOPenMenu =  ! this.isOPenMenu
      let collaps = document.getElementById('navbarNav')
      if(this.isOPenMenu){
        this._eleREf.nativeElement.classList.add('show')
        collaps?.classList.add('show')
      }else{
         this._eleREf.nativeElement.classList.remove('show')
        collaps?.classList.remove('show')
      }
    }
  
}
