import { useEffect, useRef, useState, type FC } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export interface NavChild {
  to: string;
  label: string;
}

export interface NavItem extends NavChild {
  /** 有子項目的會變成下拉選單；第一項通常是這一頁本身 */
  children?: NavChild[];
}

/** /mentors/3 這種子網址也算在 /mentors 底下；帶 #錨點 的要連錨點一起對上 */
const useIsActive = () => {
  const { pathname, hash } = useLocation();
  return (to: string, exact = false) => {
    const [path, anchor] = to.split('#');
    if (anchor) return pathname === path && hash === `#${anchor}`;
    if (exact && hash) return false;
    return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
  };
};

const NavDropdown: FC<{ item: NavItem }> = ({ item }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const isActive = useIsActive();
  const children = item.children!;
  const active = isActive(item.to) || children.some(c => isActive(c.to));

  // 觸控裝置沒有滑鼠移出事件：點選單外面就收起來
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative flex items-center"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <Link to={item.to} onClick={() => setOpen(false)} className={`transition-colors ${active ? 'text-gold' : 'hover:text-gold'}`}>
        {item.label}
      </Link>
      {/* 滑鼠移過去就會展開；這顆箭頭給鍵盤和觸控使用 */}
      <button
        type="button"
        aria-label={item.label}
        aria-expanded={open}
        onClick={(e) => setOpen(e.detail === 0 || !window.matchMedia('(hover: hover)').matches ? !open : true)}
        className={`py-2 pl-1 -mr-1 transition-colors ${active ? 'text-gold' : 'text-gray-400 hover:text-gold'}`}
      >
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        // pt-4 是標籤和選單之間的透明橋，滑鼠移下來時選單才不會消失
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">
          <ul className="min-w-48 py-2 bg-dark-lighter border border-gold/20 rounded-xl shadow-2xl shadow-black/60">
            {children.map((c) => (
              <li key={c.to}>
                <Link
                  to={c.to}
                  onClick={() => setOpen(false)}
                  className={`block px-5 py-2.5 whitespace-nowrap normal-case tracking-wider transition-colors hover:bg-white/5 ${isActive(c.to, true) ? 'text-gold' : 'text-gray-300 hover:text-gold'}`}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const DesktopNav: FC<{ items: NavItem[] }> = ({ items }) => {
  const isActive = useIsActive();
  return (
    <>
      {items.map((item) =>
        item.children ? (
          <NavDropdown key={item.to} item={item} />
        ) : (
          <Link key={item.to} to={item.to} className={`transition-colors ${isActive(item.to) ? 'text-gold' : 'hover:text-gold'}`}>
            {item.label}
          </Link>
        )
      )}
    </>
  );
};

/** 手機版：子項目直接攤開在主項目下面，不用多點一次 */
export const MobileNav: FC<{ items: NavItem[]; onNavigate: () => void }> = ({ items, onNavigate }) => {
  const isActive = useIsActive();
  return (
    <>
      {items.map((item, i) => {
        // 主項目已經連到這一頁，子項目就不再重複列
        const children = item.children?.filter(c => c.to !== item.to) ?? [];
        const active = isActive(item.to) || children.some(c => isActive(c.to));
        return (
          <div key={item.to} className={`w-full py-4 ${i < items.length - 1 ? 'border-b border-white/5' : ''}`}>
            <Link to={item.to} onClick={onNavigate} className={`block text-xl uppercase tracking-[0.2em] text-center py-1 transition-colors ${active ? 'text-gold' : 'text-gray-300 hover:text-gold'}`}>
              {item.label}
            </Link>
            {children.length > 0 && (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {children.map((c) => (
                  <Link
                    key={c.to}
                    to={c.to}
                    onClick={onNavigate}
                    className={`px-4 py-2 rounded-full border text-sm transition-colors ${isActive(c.to) ? 'border-gold text-gold bg-gold/10' : 'border-white/10 text-gray-400 hover:text-gold hover:border-gold/50'}`}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
};
