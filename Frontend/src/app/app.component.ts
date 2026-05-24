import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './service/auth/auth.service';
import { Observable } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { LoginComponent } from './components/login/login.component';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'ProyectoFinal17001625';

  constructor(private router: Router, public auth: AuthService) {

  }
  irA(ruta: string) {
    this.router.navigateByUrl(ruta);
  }

  logout() {
    this.auth.logout();
  }
  userDisplayName = '';

  ngOnInit() {
    this.userDisplayName = localStorage.getItem('loggedUser');
  }
}


