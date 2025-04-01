import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AngularSvgIconModule, SvgHttpLoader, SvgIconRegistryService, SvgLoader } from 'angular-svg-icon';
import packageJson from 'package.json';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css'],
  imports: [AngularSvgIconModule, RouterOutlet],
  providers: [
    SvgIconRegistryService,
    { provide: SvgLoader, useClass: SvgHttpLoader }
  ]
})
export class AuthComponent implements OnInit {

  public appJson: any = packageJson;
  title = this.appJson.displayName;

  constructor() {}

  ngOnInit(): void {}
}
