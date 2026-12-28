import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "../pages/disciples.module.css";

const types = {
  "Obrażenia bezpośrednie": "Trafienie od razu odbiera celowi punkty życia. Pancerz może zmniejszyć stratę.",
  "Wyssanie życia": "Atakujący odzyskuje część zadanych obrażeń jako punkty życia.",
  "Paraliż": "Sparaliżowany cel nie może wykonać akcji, dopóki trwa efekt.",
  "Leczenie": "Przywraca punkty życia rannym sojusznikom. Poległy potrzebuje wskrzeszenia.",
  "Strach": "Zmusza przeciwnika do próby ucieczki z bitwy.",
  "Zwiększenie obrażeń": "Wzmacnia ataki sojusznika. Wielkość premii podaje pole „Zmiana obrażeń”.",
  "Skamienienie": "Zamienia cel w kamień i pozbawia go możliwości działania. Ma osobną odporność, niezależną od paraliżu.",
  "Obniżenie obrażeń": "Osłabiony przeciwnik zadaje mniejsze obrażenia swoimi atakami.",
  "Obniżenie inicjatywy": "Zmniejsza inicjatywę celu, przez co może on działać później w rundzie.",
  "Otrucie": "Trucizna odbiera punkty życia w kolejnych rundach.",
  "Odmrożenie": "Mróz zadaje obrażenia w kolejnych rundach.",
  "Wskrzeszenie": "Przywraca poległego sojusznika do życia.",
  "Wyssanie życia z nadmiarem": "Część obrażeń leczy atakującego. Nadwyżka leczenia może trafić do rannych sojuszników.",
  "Oczyszczenie": "Usuwa szkodliwe efekty z sojusznika. Przywracanie punktów życia jest osobnym efektem.",
  "Przywołanie": "Wprowadza dodatkową jednostkę na wolne miejsce w szyku podczas walki.",
  "Wyssanie poziomu": "Obniża poziom przeciwnika, osłabiając jego statystyki.",
  "Dodatkowy atak": "Pozwala wybranemu sojusznikowi ponownie wykonać akcję.",
  "Naśladowanie": "Atakujący przybiera postać wybranej jednostki i korzysta z jej zdolności.",
  "Przemiana własna": "Atakujący zmienia własną postać, a wraz z nią dostępne ataki.",
  "Przemiana": "Zmienia postać celu. W nowej formie jednostka korzysta z innych statystyk i ataków.",
  "Podpalenie": "Płomienie odbierają celowi punkty życia w kolejnych rundach.",
  "Nadanie efektów": "Nakłada na cel ochronę lub inne wzmocnienia zależne od konkretnej zdolności.",
  "Roztrzaskanie": "Obniża pancerz celu. Kolejne trafienia mogą dzięki temu zadać większe obrażenia.",
};

const fields = {
  "Pancerz": "Zmniejsza obrażenia otrzymywane z trafień. Roztrzaskanie może osłabić tę ochronę.",
  "Ataki na turę": "Jednostka może zaatakować dwukrotnie. Każdy z tych ataków może mieć dodatkowy efekt oznaczony jako „Atak II”.",
  "Celność": "Bazowa szansa trafienia. Nawet przy udanym rzucie cel może być chroniony przed źródłem lub typem ataku.",
  "Inicjatywa": "Pomaga ustalić kolejność działań w rundzie. Wyższa inicjatywa daje większą szansę na wcześniejszy ruch.",
  "Obrażenia": "Wartość bazowa w danych gry. Ostateczna utrata punktów życia zależy też od efektów działających na obie strony.",
  "Uszkodzenie pancerza": "O tyle punktów atak obniża pancerz celu.",
  "Leczenie atakiem": "Bazowa liczba punktów życia przywracanych przez ten atak.",
  "Trafienie krytyczne": "Atak ma szansę zadać dodatkowe obrażenia przy trafieniu.",
  "Podział obrażeń": "Obrażenia ataku są rozdzielane między trafione cele.",
  "Przyznawane efekty": "Rodzaje premii i ochrony odczytane z modyfikatorów ataku. Skrypty mogą dodawać dalsze efekty.",
};

function defense(kind, target) {
  const match = target === "typ" || types[target] ? "typie ataku" : "źródle ataku";
  return kind === "Ochrona"
    ? "Blokuje pierwsze trafienie o wskazanym "+match+". Po wykorzystaniu tej ochrony kolejne trafienie może zadziałać."
    : "Blokuje każde trafienie o wskazanym "+match+" przez cały czas działania odporności. Trafienie jej nie zużywa.";
}

function reachHelp(reach, targets) {
  if (reach === "Sąsiednie jednostki" && targets === "2") return "Atak może objąć wybrany cel i jego sąsiada w tym samym szeregu.";
  if (targets.includes("Rozprysk")) return "Po trafieniu głównego celu rozprysk może objąć także pobliskie jednostki.";
  if (targets.includes("losowo")) return "Po wybraniu celu gra losuje dodatkowe cele spośród dostępnych jednostek.";
  if (reach.includes("Przebicie")) return "Atak może trafić również jednostkę stojącą za wybranym celem.";
  if (reach.includes("Odbicie")) return "Po pierwszym celu atak może przeskoczyć na kolejne. Liczba w nawiasie oznacza dodatkowe cele.";
  if (reach === "Wszystkie jednostki") return "Obejmuje wszystkie dostępne cele po odpowiedniej stronie pola bitwy, także w tylnym szeregu.";
  if (reach === "Dowolna jednostka") return "Możesz wskazać pojedynczy cel w przednim lub tylnym szeregu.";
  if (reach === "Sąsiednie jednostki") return "Wybierasz cel w zasięgu walki wręcz. Przedni szereg może osłonić jednostki stojące za nim.";
  if (reach === "Obszarowe") return "Obejmuje obszar dwóch rzędów i dwóch kolumn. Puste pola zmniejszają liczbę trafionych celów.";
  return "Atak obejmuje wybrane pozycje w szyku. Liczba dostępnych celów zależy od rozmieszczenia jednostek na polu bitwy.";
}

function explanation(label, value, stats) {
  const [kind, target] = label.split(" · ");
  if (kind === "Ochrona" || kind === "Odporność") {
    const effect = types[target] || types[value];
    return defense(kind,target) + (effect ? " "+effect : "");
  }
  const suffix = label.endsWith(" II") ? " II" : "";
  const field = label.replace(/ II$/, "");
  const type = stats["Typ ataku"+suffix];
  switch (field) {
    case "Atak":
      return (suffix ? "Dodatkowy efekt tej samej akcji. " : "") + types[type];
    case "Typ ataku":
      return types[type]+" Źródłem tego ataku jest „"+stats["Źródło ataku"+suffix]+"”.";
    case "Zmiana obrażeń":
    case "Zmiana inicjatywy":
      return types[type];
    case "Źródło ataku":
      return "Ochrona przed źródłem „"+value+"” może zatrzymać ten atak niezależnie od jego nazwy."+
        (type ? " Typ „"+type+"” określa, co stanie się po trafieniu." : "");
    case "Zasięg":
    case "Cele":
      return reachHelp(stats["Zasięg"+suffix], stats["Cele"+suffix]);
    case "Obrażenia":
      if (["Otrucie","Odmrożenie","Podpalenie"].includes(type)) return types[type];
      break;
  }
  return fields[field];
}

function Tooltip({anchor, id, label, text, close}) {
  const tip = useRef(null);
  useLayoutEffect(()=>{
    const rect = anchor.current.getBoundingClientRect();
    const box = tip.current;
    const left = Math.min(document.documentElement.clientWidth-box.offsetWidth-12, rect.left+(rect.width-box.offsetWidth)/2);
    const above = rect.top-box.offsetHeight-9;
    box.style.left = Math.max(12,left)+"px";
    box.style.top = Math.max(8,above>60 ? above : Math.min(rect.bottom+9,innerHeight-box.offsetHeight-8))+"px";
  },[anchor,text,label]);
  useEffect(()=>{
    const dismiss = e=>{
      if (e.key==="Escape" || (e.type==="pointerdown" && !anchor.current?.contains(e.target))) close(false);
    };
    const hide = ()=>close(false);
    document.addEventListener("keydown",dismiss);
    document.addEventListener("pointerdown",dismiss);
    window.addEventListener("scroll",hide,true);
    window.addEventListener("resize",hide);
    return ()=>{
      document.removeEventListener("keydown",dismiss);
      document.removeEventListener("pointerdown",dismiss);
      window.removeEventListener("scroll",hide,true);
      window.removeEventListener("resize",hide);
    };
  },[anchor,close]);
  return createPortal(<div className={s.combatTip} id={id} role="tooltip" ref={tip}>
    <strong>{label}</strong>{text}
  </div>,document.body);
}

export default function CombatHelp({label, value, stats}) {
  if ((label.startsWith("Ochrona · ") || label.startsWith("Odporność · ")) && value.includes(", ")) {
    return value.split(", ").map((part,i)=><React.Fragment key={part}>
      {i>0 && ", "}<CombatHelp label={label} value={part} stats={stats}/>
    </React.Fragment>);
  }
  const text = explanation(label,value,stats);
  if (!text) return value;
  return <Hint label={label} value={value} text={text}/>;
}

function Hint({label, value, text}) {
  const [open,setOpen] = useState(false);
  const anchor = useRef(null);
  const id = useId();
  const show = ()=>setOpen(true);
  return <>
    <button className={s.combatHelp} type="button" ref={anchor} aria-describedby={open?id:undefined}
      aria-label={label===value ? value : label+" · "+value}
      onPointerEnter={e=>{if (e.pointerType==="mouse") show();}}
      onPointerLeave={e=>{if (e.pointerType==="mouse") setOpen(false);}}
      onFocus={show} onClick={show}
      onBlur={()=>setOpen(false)}>{value}</button>
    {open && <Tooltip anchor={anchor} id={id} label={label===value ? value : label+" · "+value} text={text} close={setOpen}/>}
  </>;
}
