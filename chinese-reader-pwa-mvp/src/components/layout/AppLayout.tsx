import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';
export type AppTab='analyze'|'cards'|'review'|'history'|'settings';
export function AppLayout({activeTab,title,children}:{activeTab:AppTab;title?:string;children:ReactNode}){ return <div className="app-shell"><div className="phone">{title&&<header className="header"><h1>{title}</h1></header>}<main className="main">{children}</main><BottomNav activeTab={activeTab}/></div></div>; }
