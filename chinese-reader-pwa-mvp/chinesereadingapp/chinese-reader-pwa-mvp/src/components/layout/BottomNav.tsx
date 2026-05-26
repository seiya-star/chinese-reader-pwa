import { NavLink } from 'react-router-dom';
import type { AppTab } from './AppLayout';
const items=[['analyze','分析','/'],['cards','カード','/cards'],['review','復習','/review'],['history','履歴','/history'],['settings','設定','/settings']] as const;
export function BottomNav({activeTab}:{activeTab:AppTab}){ return <nav className="bottom-nav">{items.map(([key,label,to])=><NavLink key={key} to={to} className={activeTab===key?'active':''}>{label}</NavLink>)}</nav>; }
