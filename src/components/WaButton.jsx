import { waLink } from '../data.js';
import Icon from './Icon.jsx';

export default function WaButton({ message, className = 'btn bp', style, icon = true, children }) {
  return (
    <a className={className} style={style} href={waLink(message)} target="_blank" rel="noopener noreferrer">
      {icon && <Icon name="whatsapp" size={20} />}
      {children}
    </a>
  );
}
