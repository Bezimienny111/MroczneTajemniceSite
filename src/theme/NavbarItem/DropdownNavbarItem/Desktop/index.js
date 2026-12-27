import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import NavbarItem from "@theme/NavbarItem";

export default function DesktopDropdown({ items, label, html, position, className }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event) {
      if (event.key !== "Escape") return;
      if (trigger.current.parentElement.contains(document.activeElement)) {
        trigger.current.focus();
      }
      setOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div
      className={clsx("navbar__item dropdown", {
        "dropdown--right": position === "right",
        "dropdown--show": open,
      })}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.querySelector(".dropdown__menu:focus-within")) {
          setOpen(false);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={clsx("clean-btn navbar__link", className)}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(event) => setOpen(event.detail > 0 || !open)}
      >
        {html ? <span dangerouslySetInnerHTML={{ __html: html }} /> : label}
      </button>
      <ul
        id={menuId}
        className="dropdown__menu"
        onClick={(event) => {
          if (event.target.closest("a")) setOpen(false);
        }}
      >
        {items.map((item, index) => (
          <NavbarItem
            key={item.to ?? item.href ?? index}
            isDropdownItem
            activeClassName="dropdown__link--active"
            {...item}
          />
        ))}
      </ul>
    </div>
  );
}
