import React, { useLayoutEffect, useRef } from 'react';

/** 只有 ✕ 圖示的關閉按鈕要靠這個名稱，螢幕閱讀器才知道它是做什麼的 */
export const closeLabel = (lang: string) => (lang === 'en' ? 'Close' : lang === 'ja' ? '閉じる' : '關閉');

/**
 * 全螢幕彈窗的外框，用瀏覽器內建的 <dialog>（showModal）。
 * 按 Esc 會呼叫 onClose、打開時焦點移進彈窗、背後的網頁點不到也 Tab 不到，
 * 關閉後焦點回到打開它的按鈕。外觀完全由 className 決定，所以直接拿原本彈窗最外層
 * <div className="fixed inset-0 …"> 的 class 來用，畫面和動畫都不變。
 */
export default function ModalDialog({
  onClose,
  label,
  className = '',
  children,
}: {
  onClose: () => void;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // useLayoutEffect：在畫面繪出前就 showModal，不會先閃一下非彈窗狀態的版面
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    // Esc 先交給 React 關（才跑得到 AnimatePresence 的退場動畫），不讓瀏覽器直接關掉
    const onCancel = (e: Event) => {
      e.preventDefault();
      onCloseRef.current();
    };
    dialog.addEventListener('cancel', onCancel);
    return () => {
      dialog.removeEventListener('cancel', onCancel);
      if (dialog.open) dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      // 清掉 <dialog> 預設的邊框、底色、內距、置中與最大寬高，交給 className 決定
      className={`m-0 w-full h-full max-w-none max-h-none border-0 bg-transparent text-inherit backdrop:bg-transparent ${className}`}
    >
      {children}
    </dialog>
  );
}
