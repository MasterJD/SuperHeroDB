import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsultarComponent } from './components/consultar/consultar.component';
import { LoginComponent } from './components/login/login.component';
import { RegistrarseComponent } from './components/registrarse/registrarse.component';
import { IngresoComponent } from './components/ingreso/ingreso.component';


const routes: Routes = [
  { path: 'consultar', component: ConsultarComponent },
  { path: 'login', component: LoginComponent }
];

@NgModule({
  imports: [RouterModule.forRoot([
    { path: '', component: ConsultarComponent },
    { path: 'consultar', component: ConsultarComponent },
    { path: 'login', component: LoginComponent },
    { path: 'registrarse', component: RegistrarseComponent },
    { path: 'ingreso', component: IngresoComponent }

  ])],
  exports: [RouterModule]
})
export class AppRoutingModule { }
