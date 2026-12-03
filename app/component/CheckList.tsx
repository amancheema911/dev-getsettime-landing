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
  innerClassName = "flex items-start gap-2",  
  textClassName = "",
}: CheckListItemProps) {

  return (
    <div className={wrapperClassName}>
      <div className={innerClassName}>
        <div><svg viewBox="-1.6 -1.6 19.2 19.2" fill="currentColor" className="w-5 h-5 text-indigo-600" transform="matrix(1, 0, 0, 1, 0, 0)rotate(0)"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"></path> </g></svg></div>
        <div className={textClassName}>{text}</div>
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
