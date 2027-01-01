import Home from './home-client';
import {pageMeta} from './seo';

export const metadata = pageMeta(
  'JUWA3X | Juwa 777 Guides for Download, Login & Games',
  'JUWA3X is an independent guide to Juwa 777. Find Android and iPhone setup steps, player login help, app fixes and an illustrated game gallery. 18+.',
  '/',
);

export default function Page() {
  return <Home/>;
}
