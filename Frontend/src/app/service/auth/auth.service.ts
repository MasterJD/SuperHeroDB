import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { LoginComponent } from 'src/app/components/login/login.component';

const httpHeader = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  constructor(private http: HttpClient, private router: Router) { }
  login(credentials): Observable<any> {
    let url = "http://localhost:3306/login";
    return this.http.post(url, credentials, httpHeader);
  }
  register(userInfo): Observable<any> {
    let url = "http://localhost:3306/registro";
    return this.http.post(url, userInfo, httpHeader);
  }
  heroe(heroe): Observable<any> {
    let url = "http://localhost:3306/heroe";
    return this.http.post(url, heroe, httpHeader);
  }
  poderes(poderes): Observable<any> {
    let url = "http://localhost:3306/poderes";
    return this.http.post(url, poderes, httpHeader);
  }
  peliculas(peliculas): Observable<any> {
    let url = "http://localhost:3306/peliculas";
    return this.http.post(url, peliculas, httpHeader);
  }
  isLogin() {
    let islog = localStorage.getItem("isLogin") === "valido";
    return islog;
  }

  guardarSenal() {
    localStorage.setItem("isLogin", "valido");
  }

  logout() {
    localStorage.removeItem("isLogin");
    this.router.navigateByUrl("/login");
  }
}
