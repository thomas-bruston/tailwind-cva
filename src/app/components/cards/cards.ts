import { Component,Input } from '@angular/core';
import { cva } from 'class-variance-authority';

const cardsVariants = cva(
  'bg-white rounded-xl border transition-shadow duration-200',
  {
  variants: {
    padding: {
      sm : 'p-3',
      md : 'p-5',
      lg : 'p-8',
    },
    hoverable: {
      true : 'hover:shadow-lg cursor-pointer',
      false : '',
    }

  },
  defaultVariants: {
    padding: 'md',
    hoverable: false,
  }
});



@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {
  @Input() padding : 'sm'|'md'|'lg' = 'md';
  @Input() hoverable : boolean = false ;

  get classes() : string{
    return cardsVariants({
      padding : this.padding,
      hoverable : this.hoverable,
    });
  }
}
