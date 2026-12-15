import type {InputHTMLAttributes} from 'react';
import type {AppPort} from '../app/port';
import {Icon} from './Icon';
import './animated-checkbox.css';
/** Native checkbox remains the focusable, labelled control; the Lucide mark is presentation only. */
export function AnimatedCheckbox({port,...props}:Omit<InputHTMLAttributes<HTMLInputElement>,'type'>&{port:Pick<AppPort,'icon'>}){
 return <span className="animated-checkbox"><input {...props} type="checkbox"/><span className="animated-checkbox-face" aria-hidden="true"><Icon name="check" port={port}/></span></span>;
}
