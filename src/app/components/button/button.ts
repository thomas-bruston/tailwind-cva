import { Component,input,Input } from '@angular/core';
import { cva } from 'class-variance-authority';
import { NgClass } from "../../../../node_modules/@angular/common/types/_common_module-chunk";


const buttonVariants = cva(
  'px-4 py-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer',

  {variants : {
    variant : {
      primary : 'bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700',
      secondary : 'bg-white text-gray-800 hover:bg-gray-400 border border-gray-400',
      danger : "bg-red-500 text white hover:bg-red-600 active:bg-red-700",
    },
    size : {
      sm : 'text-xs px3" py-1.5',
      md : 'text-sm px-4 py-2',
      lg : 'text-base px-6 py-3'
    },
    disabled : {
      true : 'opacity-50 cursor-not-allowed pointer-events-none',
      false : ''
    },
    defaultVariant : {
      variant : 'primary',
      size : 'sm',
      disabled : false
    }

  }}

);



@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input() variant : 'primary'|'secondary'|'danger' = 'primary';
  @Input() size : 'sm'|'md'|'lg' = 'sm';
  @Input() disabled : boolean = false;

  get classes() : string{
    return buttonVariants({
      variant : this.variant,
      size : this.size,
      disabled : this.disabled,
    });
  }
}

