import { CommonModule } from '@angular/common';

import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item.html'
})
export class ItemComponent {
  @Input() ItemName!: string;
  @Input() ItemPrice!: number;
}

  

