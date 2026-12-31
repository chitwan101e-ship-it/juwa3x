import Home from './home-client';
import {pageMeta} from './seo';

export const metadata = pageMeta(
  'JUWA3X | Juwa 777 Guides for Download, Login & Games',
  'Juwa 777 guides on juwa3x.com: Android and iPhone download, login help, slots, fish games, keno, and the FAQ. 18+.',
  '/',
);

export default function Page() {
  return <Home/>;
}
