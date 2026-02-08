import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowecase]'
})
export class LowecaseDirective implements OnInit{

  constructor(private _eleRef: ElementRef,
      private _render : Renderer2
  ) { }
 ngOnInit(): void {
  
 }

 @HostListener('keyup')
 onSearch(){
 let val=  (this._render.selectRootElement(this._eleRef.nativeElement).value as string).toLowerCase()
   this._eleRef.nativeElement.value = val
   console.log(val);
   
 }
}
