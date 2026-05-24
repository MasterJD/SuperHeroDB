import { Component, OnInit, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth/auth.service';
import CryptoJS from 'crypto-js';

@Component({
  selector: 'app-registrarse',
  templateUrl: './registrarse.component.html',
  styleUrls: ['./registrarse.component.scss']
})
export class RegistrarseComponent implements OnInit {

  formulario: FormGroup;
  constructor(private elementRef: ElementRef, private fb: FormBuilder, private router: Router, private auth: AuthService) { }

  ngOnInit(): void {
    this.formulario = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.minLength(10), Validators.email]],
      password: ['', Validators.required]
    });
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = '#434343';
  }
  irA(ruta: string) {
    this.router.navigateByUrl(ruta);
  }

  register() {
    let parameters = this.formulario.value;
    var passwordBytes = CryptoJS.enc.Utf16LE.parse(parameters.password);
    var sha1Hash = CryptoJS.SHA1(passwordBytes);
    var sha1HashToBase64 = sha1Hash.toString(CryptoJS.enc.Base64);
    parameters.password = CryptoJS.enc.Utf16.parse(sha1HashToBase64);
    parameters.password = CryptoJS.SHA1(parameters.password).toString();

    console.log(parameters.password);
    if (this.formulario.valid) {
      this.auth.register(parameters).subscribe(data => {
        if (data.status === 1) this.router.navigateByUrl('/login');
        else alert("Error al ejecutarlo");
      });
    } else {
      alert("Debe de ingresar correctamente lo datos");
    }
  }
}
