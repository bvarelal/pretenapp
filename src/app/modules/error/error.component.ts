import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SvgHttpLoader, SvgIconRegistryService, SvgLoader } from 'angular-svg-icon';

@Component({
  selector: 'app-error',
  imports: [RouterOutlet],
  templateUrl: './error.component.html',
  providers: [
    SvgIconRegistryService,
    { provide: SvgLoader, useClass: SvgHttpLoader }
  ]
})
export class ErrorComponent {}
