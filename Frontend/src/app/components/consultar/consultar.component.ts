import { Component, OnInit, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-consultar',
  templateUrl: './consultar.component.html',
  styleUrls: ['./consultar.component.scss']
})
export class ConsultarComponent implements OnInit {

  formulario: FormGroup;
  heroes: any[] = [];

  constructor(private elementRef: ElementRef, private fb: FormBuilder, private router: Router, private http: HttpClient) { }

  ngOnInit(): void {
    this.formulario = this.fb.group({
      editorial: [''],
      poderes: [''],
      sexo: ['1']
    });
    // Load heroes from backend (uses dummy adapter if DB is down)
    this.http.get<any>('http://localhost:3306/infocompleta').subscribe(res => {
      if (res && res.filas) this.heroes = res.filas;
      else if (Array.isArray(res)) this.heroes = res;
    }, err => {
      console.error('Error loading heroes', err);
    });
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = '#434343';
  }
  irA(ruta: string) {
    this.router.navigateByUrl(ruta);

  }
}
