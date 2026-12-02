import type { Product } from '../lib/catalog';

export function Diagram({ kind }: { kind: Product['art'] }) {
  const drawings: Record<Product['art'], React.ReactNode> = {
    cable: <>
      <path d="M35 88 279 48m-244 44 244-40M58 88v73m-10 0h21m181-103v102m-12 0h25M58 135l22-51m170 49-31-71" />
      <path className="diagram-accent" d="M35 88 279 48M107 115h30v20h-30zM181 100h26v20h-26z" />
      <path d="M109 81l3 11 12 5v18m59-47 3 11 8 4v17m-88 21h30m46-15h25m-141 55h206" />
      <circle cx="115" cy="77" r="6"/><circle cx="188" cy="66" r="5"/>
      <path className="diagram-faint" d="M28 169h264m-175-30v21m10-21v21m88-79h51m-23-46h27" />
    </>,
    belt: <>
      <path d="M47 112l177-41 48 25-178 43zM47 112v14l47 25 178-44V96M94 139v12m-28-14v27h8v-23m46 4v29h8v-31m109-27v24h8v-26m16-4v22h7v-24M127 158l109-27"/>
      <path className="diagram-accent" d="M58 112l167-36 35 19-166 38zm14-3 37 20m-23-23 37 19m-24-22 37 19m-23-22 37 19m-24-22 37 19m-23-22 37 19m-23-22 37 19m-23-22 37 19m-23-22 37 19m-23-22 37 19m-23-22 37 19"/>
      <path className="diagram-faint" d="M42 168h65m103-19h75M83 154v21m69-28v25m70-108h49m13 23v26" />
    </>,
    pool: <>
      <path d="m44 86 169-38 63 33-169 41zm0 0 11 42 53 33 156-43 12-37m-169 41 1 39m-51-70 156-34 48 25-154 36zm31 57v15h8v-11m34 4v15h8v-18m104-28v12h8v-14"/>
      <path className="diagram-accent" d="M74 95c9-6 15 4 24-1s18-9 29-4 18-5 28-7 18 1 28-5 18-4 26-5m-113 33c9-6 15 4 24-1s18-9 29-4 18-5 28-7 18 1 28-5 18-4 26-5m-119 54 144-39" />
      <path className="diagram-faint" d="M33 84v42m236 9h22m-13-66h16M49 151h38m-26-11v19" />
    </>,
    drive: <>
      <path d="M47 72h227m-227 5h227m-153 13h79l22 18v26l-22 14h-79l-22-14v-26zm-1 5v47m79-47v47m-68 6v12h54v-12m-69-58V76m88 14V76m-68 85-10 12m54-12 10 12"/>
      <circle cx="132" cy="71" r="12"/><circle cx="186" cy="71" r="12"/>
      <path className="diagram-accent" d="M138 103h48v30h-48zM147 112h30m-30 7h30m-30 7h30"/>
      <path className="diagram-faint" d="M84 89v60m149-60v60m-117 27h89"/>
    </>,
    tractor: <>
      <path d="M50 77h220m-220 5h220m-160 16h100l15 21v25h-21l-9 15h-69l-10-15H94v-24zM122 98V77m73 21V77m-93 55h23m68 0h21"/>
      <circle cx="122" cy="74" r="11"/><circle cx="195" cy="74" r="11"/>
      <path className="diagram-accent" d="M131 108h57v33h-57zM140 116h40m-40 7h40m-40 7h25m-48 31h-18m106 0h18"/>
      <path className="diagram-faint" d="M86 100v48m150-48v48m-100 23h47"/>
    </>,
    brake: <>
      <path d="M53 103h216m-216 6h216m-158-29 18-9h69l13 19v47l-20 14h-65l-15-21zm17-7v29m62-28v28m-62 9v37m62-37v37m-72-32h81m-81 12h81"/>
      <path className="diagram-accent" d="M140 84h37v15h-37zm0 32h37v20h-37zm71-22 20-31 13 7-27 39"/>
      <path className="diagram-faint" d="M99 69v85m113 4h39m-119 2h58"/>
    </>,
    wheel: <>
      <path d="M161 50c-37 0-62 28-62 62s25 62 62 62h19c34 0 57-27 57-62s-23-62-57-62zM178 50c-35 0-61 28-61 62s27 62 61 62"/>
      <circle cx="178" cy="112" r="47"/><circle cx="178" cy="112" r="20" className="diagram-accent"/><circle cx="178" cy="112" r="10"/>
      <path className="diagram-faint" d="M82 112h165m-69-77v154m-89-19h19m-19-118h19m-15 0v118"/>
    </>,
    trolley: <>
      <path d="M45 93h231m-231 5h231m-156-3 3 25h74l5-25m-78 25 13 15h45l15-15m-35 15v24c0 17-22 16-22 3"/>
      <circle cx="128" cy="80" r="19"/><circle cx="196" cy="80" r="19"/><circle className="diagram-accent" cx="128" cy="80" r="8"/><circle className="diagram-accent" cx="196" cy="80" r="8"/>
      <path className="diagram-accent" d="M139 106h44m-44 7h44"/>
      <path className="diagram-faint" d="M107 52h108m-105-7v14m100-14v14m-96 98h22m37 0h31"/>
    </>,
    bamak: <>
      <path d="m160 47 71 38v53l-71 38-71-38V85zm0 0v54m0 75v-75m-71-16 71 39 71-39m-142 53 71-37 71 37" />
      <path className="diagram-accent" d="m112 92 48-25 48 25-48 26zm0 43 48-25 48 25-48 26z" />
      <path className="diagram-faint" d="M75 69v85m170-85v85m-132-112h94m-94 139h94" />
    </>,
  };
  return <svg viewBox="0 0 320 210" className="diagram" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[kind]}</svg>;
}

export function SystemDiagram() {
  return <svg viewBox="0 0 530 280" fill="none" stroke="currentColor" strokeWidth="1.4" className="system-diagram" aria-hidden="true">
    <path opacity=".24" d="M22 222h485M26 236h478M75 64v179m195-179v179m195-179v179M42 114h451" strokeDasharray="3 5"/>
    <path d="M65 123v98m10-100v100m-20 0h30m-13-26 35-79m350-39v144m9-146v146m-20 0h30m-16-26-31-113"/>
    <path className="diagram-accent" strokeWidth="2.3" d="M43 123 484 73"/>
    <path d="m132 113 3 18 13 10v20m107-64 3 18 13 10v20m111-63 3 18 13 10v20"/>
    <circle cx="132" cy="112" r="8"/><circle cx="255" cy="98" r="8"/><circle cx="382" cy="83" r="8"/>
    <path className="diagram-accent" d="M126 161h43l-5 22h-33zm123-16h43l-5 22h-33zm127-15h43l-5 22h-33z"/>
    <path opacity=".5" d="M113 206h70m55-11h67m60-10h64m-284-25v20m125-35v20m126-35v20M126 167h43m80-16h43m84-15h43"/>
  </svg>;
}
