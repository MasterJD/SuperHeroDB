import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, FormBuilder, FormsModule } from '@angular/forms';
import { ConsultarComponent } from './components/consultar/consultar.component';
import { LoginComponent } from './components/login/login.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { ResultadosComponent } from './components/resultados/resultados.component';
import { MatTableModule } from '@angular/material/table';
import { RegistrarseComponent } from './components/registrarse/registrarse.component';
import { IngresoComponent } from './components/ingreso/ingreso.component';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { PoderesComponent } from './components/poderes/poderes.component';
import { PeliculasComponent } from './components/peliculas/peliculas.component';


@NgModule({
  declarations: [
    AppComponent,
    ConsultarComponent,
    LoginComponent,
    ResultadosComponent,
    RegistrarseComponent,
    IngresoComponent,
    PoderesComponent,
    PeliculasComponent
  ],
  entryComponents: [PoderesComponent, PeliculasComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    RouterModule,
    MatInputModule,
    MatIconModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatDividerModule,
    MatRadioModule,
    MatButtonModule,
    MatTabsModule,
    MatTabsModule,
    HttpClientModule,
    MatCardModule,
    MatButtonToggleModule,
    MatMenuModule,
    MatDialogModule,
    FormsModule

  ],
  providers: [PoderesComponent, PeliculasComponent],
  bootstrap: [AppComponent]
})
export class AppModule { }
