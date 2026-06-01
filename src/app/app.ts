import { Component } from '@angular/core';
import { Button } from "./components/button/button";
import { Cards } from "./components/cards/cards";
import { InputComponent } from './components/input/input';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',   
  styleUrl: './app.css',
  imports: [Button, Cards,InputComponent,ReactiveFormsModule]      
})
export class App {}