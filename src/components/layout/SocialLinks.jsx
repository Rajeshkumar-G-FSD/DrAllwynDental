import clinic from '../../config/clinic.js';
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '../ui/BrandIcons.jsx';

const NETWORKS = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'facebook', label: 'Facebook', Icon: FacebookIcon },
  { key: 'youtube', label: 'YouTube', Icon: YoutubeIcon },
];

/** Renders only the social profiles configured in clinic.social. */
export default function SocialLinks({ size = 'md', className = '', tone = 'light' }) {
  const items = NETWORKS.filter((n) => clinic.social[n.key]);
  if (!items.length) return null;
  const box = size === 'sm' ? 'h-7 w-7' : 'h-10 w-10';
  const icon = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const toneCls = tone === 'light' ? 'bg-white/10 text-white hover:bg-cyan-brand hover:text-navy' : 'bg-ice text-royal hover:bg-royal hover:text-white';
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ key, label, Icon }) => (
        <li key={key}>
          <a href={clinic.social[key]} target="_blank" rel="noopener noreferrer" aria-label={`${clinic.name} on ${label}`} className={`grid ${box} place-items-center rounded-full transition ${toneCls}`}>
            <Icon className={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
