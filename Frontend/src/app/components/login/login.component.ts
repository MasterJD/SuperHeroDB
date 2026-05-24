import { Component, OnInit, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import CryptoJS from 'crypto-js';
import { AuthService } from 'src/app/service/auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  formulario: FormGroup;
  parameters: FormGroup;
  email: FormGroup;
  password: FormGroup;

  constructor(private elementRef: ElementRef, private fb: FormBuilder, private router: Router, private auth: AuthService) {

  }

  ngOnInit(): void {
    this.formulario = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = '#434343';
  }
  irA(ruta: string) {
    this.router.navigateByUrl(ruta);
  }
  login() {
    let parameters = this.formulario.value;
    var passwordBytes = CryptoJS.enc.Utf16LE.parse(parameters.password);
    var sha1Hash = CryptoJS.SHA1(passwordBytes);
    var sha1HashToBase64 = sha1Hash.toString(CryptoJS.enc.Base64);
    parameters.password = CryptoJS.enc.Utf16.parse(sha1HashToBase64);
    parameters.password = CryptoJS.SHA1(parameters.password).toString();

    console.log(parameters.password);
    this.auth.login(parameters).subscribe(data => {
      if (data.status === 1) {
        alert("Exitoso");
        this.auth.guardarSenal();
        this.auth.isLogin()
        localStorage.setItem('loggedUser', parameters.email);
        window.location.href = '/consultar';
        this.router.navigateByUrl('/consultar');
      }
      else {
        alert("Fallido");
        localStorage.setItem('loggedUser', "LOGIN");

      }
    });
  }

}
