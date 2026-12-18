import type { ElementType, ReactNode } from "react";

type CheckListItemProps = {
  text?: ReactNode;
  children?: ReactNode;
  index?: number;
  wrapperClassName?: string;
  innerClassName?: string;
  textClassName?: string;
};

export function CheckListItem({
  text,  
  wrapperClassName = "group p-2",
  innerClassName = "flex items-start gap-1.5",  
  textClassName = "",
}: CheckListItemProps) {

  return (
    <div className={wrapperClassName}>
      <div className={innerClassName}>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-100 text-indigo-700">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
            <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3-3a1 1 0 111.414-1.41l2.293 2.29 6.493-6.49a1 1 0 011.415 0z" clipRule="evenodd" />
          </svg>
        </span>
        <p className={textClassName}>{text}</p>
      </div>
    </div>
  );
}

type CheckListProps = {
  items: readonly string[];
  gridClassName?: string;
  itemWrapperClassName?: string;
  itemInnerClassName?: string;
  itemTextClassName?: string;
};

export default function CheckList({
  items,
  gridClassName = "grid gap-3 sm:grid-cols-2",
  itemWrapperClassName,
  itemInnerClassName,
  itemTextClassName,
}: CheckListProps) {
  return (
    <div className={gridClassName}>
      {items.map((item, i) => (
        <CheckListItem
          key={String(item)}
          text={item}
          wrapperClassName={itemWrapperClassName}
          innerClassName={itemInnerClassName}
          textClassName={itemTextClassName}
        />
      ))}
    </div>
  );
}
