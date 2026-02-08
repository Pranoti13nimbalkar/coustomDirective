import { Directive, ElementRef, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCssHighlighter]'
})
export class CssHighlighterDirective implements OnInit{
 
  constructor(private _eleRef: ElementRef,
    private _render : Renderer2

  ) { }


  ngOnInit(): void {
    this._eleRef.nativeElement.style.backgroundColor= 'orange'  }
}
