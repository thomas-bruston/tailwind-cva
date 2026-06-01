import { Component,Input,forwardRef} from '@angular/core';
import { ControlValueAccessor,NG_VALUE_ACCESSOR } from '@angular/forms';
import { cva } from 'class-variance-authority';

const inputVariants = cva(
   'w-full px-3 py-2 rounded-md border text-sm transition-colors duration-200 outline-none bg-white text-gray-900',
   {
    variants: {
      state:{
        default : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200',
        error :'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200',
         success: 'border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-200',

      },
      disabled:{
        true : 'bg-gray-50 text-gray-400 cursor-not-allowed',
        false :''
      },
      defaultVariant:{
        state : 'default',
        disabled : 'false',
      }
   }}
);

@Component({
  selector: 'app-input',
  providers : [{
    provide : NG_VALUE_ACCESSOR,
    useExisting : forwardRef(() => InputComponent),
    multi : true
  }],
  imports: [],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class InputComponent implements ControlValueAccessor {
  @Input() state : 'default' | 'error' | 'success' = 'default';
  @Input() disabled : boolean = false;
  @Input() placeholder : string ='';
  @Input({ required: true }) label!: string;
  @Input() errorMessage : string ='';

  value : string ='';
  onChange = (_:string) =>{};
  onTouched = () =>{};

  get classes(): string{
    return inputVariants({
      state : this.state,
      disabled : this.disabled,
    });

  } 

    onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.value = val;
    this.onChange(val);
  }

  writeValue(val: string): void { this.value = val ?? ''; }
  registerOnChange(fn: (_: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(disabled: boolean): void { this.disabled = disabled; }
}


