import './globals.css';
import type { ReactNode } from 'react';
export const metadata={title:'ROAST.ME',description:'You asked for honesty. We removed the filter.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
