import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAdvancedCssHighter]'
})
export class AdvancedCssHighterDirective implements OnInit{
@Input() defaultColor: string= 'orange';
@Input() hoverColor!: string;

  constructor(private _eleRef: ElementRef,
    private _rendere: Renderer2
  ) { }

ngOnInit(): void {
 
}


@HostListener('mouseover')
onmousover(){
  this._rendere.setStyle(this._eleRef.nativeElement,'backgroundColor',this.defaultColor)
}
@HostListener('mouseout')
onmouseout(){
  this._rendere.setStyle(this._eleRef.nativeElement,'backgroundColor','black')
}

@HostBinding('style.backgroundColor')
bgColor:string= this.defaultColor


@HostListener('mouseover')
onmousover2(){
  this.bgColor= this.hoverColor
}
@HostListener('mouseout')
onmouseout2(){
  this.bgColor= this.defaultColor
}


}
