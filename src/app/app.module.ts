import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { SummaryPipe } from './shared/pipe/summary.pipe';
import { WordLimitPipe } from './shared/pipe/word-limit.pipe';
import { FilterPipe } from './shared/pipe/filter.pipe';
import { FormsModule } from '@angular/forms';
import { CssHighlighterDirective } from './shared/directive/css-highlighter.directive';
import { AdvancedCssHighterDirective } from './shared/directive/advanced-css-highter.directive';
import { LowecaseDirective } from './shared/directive/lowecase.directive';
import { NavbarToggleDirective } from './shared/directive/navbar-toggle.directive';

@NgModule({
  declarations: [
    AppComponent,
    SummaryPipe,
    WordLimitPipe,
    FilterPipe,
    CssHighlighterDirective,
    AdvancedCssHighterDirective,
    LowecaseDirective,
    NavbarToggleDirective
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
