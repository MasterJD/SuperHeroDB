import { Component, OnInit, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AuthService } from 'src/app/service/auth/auth.service';
import { PoderesComponent } from '../poderes/poderes.component';
import { PeliculasComponent } from '../peliculas/peliculas.component';


@Component({
  selector: 'app-ingreso',
  templateUrl: './ingreso.component.html',
  styleUrls: ['./ingreso.component.scss']
})

export class IngresoComponent implements OnInit {

  formulario: FormGroup;
  parameters: FormGroup;
  poder: string;
  pelicula: string;
  lista_poderes = [];
  lista_peliculas = [];

  constructor(public dialog: MatDialog, private elementRef: ElementRef, private fb: FormBuilder, private router: Router, private auth: AuthService) { }

  ngOnInit(): void {
    if (!this.auth.isLogin()) {
      this.router.navigateByUrl('/login');
    }
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      historia: ['', Validators.required],
      sexo: ['1'],
      priaparicion: ['', Validators.required],
      editorial: ['', Validators.required],
      poder: ['', Validators.required],
      pelicula: ['', Validators.required],

    });
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = '#434343';
  }
  irA(ruta: string) {
    this.router.navigateByUrl(ruta);
  }

  openPoder() {
    let dialogRef = this.dialog.open(PoderesComponent, { data: { poder: this.poder } });

    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      this.poder = result;
      this.lista_poderes.push(this.poder);
      console.log(this.lista_poderes);
    });

  }
  openPelicula() {
    let dialogRef = this.dialog.open(PeliculasComponent, { data: { poder: this.poder } });

    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      this.pelicula = result;
      this.lista_peliculas.push(this.pelicula);
      console.log(this.lista_peliculas);
    });
  }

  guardarHeroe() {
    let parameters = this.formulario.value;
    this.auth.heroe(parameters).subscribe(data => {
      if (data.status === 1) {
        alert("Heroe guardado con exito!");
      }
      else {
        alert("No se pudo guardar el heroe");
      }
    });
  }

}
