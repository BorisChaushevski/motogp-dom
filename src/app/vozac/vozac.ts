import { Component, Input } from '@angular/core';
import { Shofer } from '../shofer';

@Component({
  selector: 'app-vozac',
  standalone: true,
  imports: [],
  templateUrl: './vozac.html',
  styleUrl: './vozac.css'
})
export class Vozac {
  @Input() motordzija?: Shofer;
  @Input() index: number = 0;

  funk() {
    console.log('Kopcheto e kliknato');
  }
}