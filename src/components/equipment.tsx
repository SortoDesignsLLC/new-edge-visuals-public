function Lens({x,y,r}:{x:number;y:number;r:number}) {
  return <g transform={`translate(${x} ${y}) scale(${r/10})`}>
    <circle r="10" fill="#101011" stroke="#656362"/>
    <circle r="8" fill="#161719" stroke="#a28f6c" strokeWidth=".7"/>
    <circle r="6.6" fill="url(#lens-glass)"/>
    <circle r="3.8" fill="#080919"/><circle cx="-2.5" cy="-3" r="1.6" fill="#fff" opacity=".76"/>
  </g>
}

function PhotoCamera(){
  return <svg viewBox="0 0 100 100">
    <rect x="13" y="23" width="18" height="7" rx="2" fill="url(#grip)"/>
    <rect x="73" y="24" width="12" height="6" rx="2" fill="url(#grip)"/>
    <path d="M14 29h22l6-10h22l7 10h15q6 0 6 7v37q0 6-6 6H14q-6 0-6-6V36q0-7 6-7Z" fill="url(#housing)"/>
    <path d="M10 41h80v28q0 8-7 8H16q-6 0-6-7Z" fill="#19191a"/>
    <rect x="7" y="31" width="22" height="49" rx="6" fill="url(#grip)"/>
    <rect x="12" y="35" width="12" height="4" rx="2" fill="#121214"/>
    <path d="M46 25h14" stroke="#d9be8f" strokeWidth="2.5"/>
    <rect x="76" y="33" width="10" height="5" rx="1" fill="#d2c4ab"/>
    <circle cx="54" cy="55" r="27" fill="url(#grip)" stroke="#111" strokeWidth="1.6"/>
    <Lens x={54} y={55} r={23}/>
    <circle className="photo-iris" cx="54" cy="55" r="9" fill="none" stroke="#78787b" opacity=".75"/>
    <path d="M45 52q1-6 8-7" stroke="#e5eff9" strokeWidth="2" opacity=".8"/>
    <circle className="photo-glint" cx="49" cy="48" r="4" fill="white"/>
  </svg>
}
function Gimbal(){
  return <svg viewBox="0 0 100 100">
    <defs>
      <linearGradient id="grip"><stop stopColor="#0f0e0e"/><stop offset=".32" stopColor="#575657"/><stop offset=".65" stopColor="#232323"/><stop offset="1" stopColor="#090909"/></linearGradient>
      <linearGradient id="housing" x2=".18" y2="1"><stop stopColor="#656567"/><stop offset=".28" stopColor="#333336"/><stop offset="1" stopColor="#101012"/></linearGradient>
      <radialGradient id="lens-glass" cx=".35" cy=".2" r=".9"><stop stopColor="#89aeba"/><stop offset=".45" stopColor="#182639"/><stop offset=".82" stopColor="#412638"/><stop offset="1" stopColor="#181b21"/></radialGradient>
    </defs>
    <g transform="rotate(10 50 60)">
      <rect x="43" y="52" width="15" height="44" rx="5" fill="url(#grip)"/>
      <path d="M44 76h13" stroke="#ac8b54" strokeWidth="2"/>
      <rect x="40" y="51" width="21" height="23" rx="4" fill="url(#housing)"/>
      <circle cx="50" cy="63" r="5" fill="#101011" stroke="#777"/>
      <circle cx="50" cy="62" r="2.5" fill="#646469"/>
    </g>
    <path d="M51 51H25Q15 51 15 41V24H29" fill="none" stroke="#202022" strokeWidth="7"/>
    <path d="M51 49H25Q14 49 14 40V24" fill="none" stroke="#777" strokeWidth="1.6"/>
    <circle cx="16" cy="25" r="9" fill="url(#grip)"/>
    <rect x="38" y="45" width="27" height="11" rx="4" fill="url(#grip)"/>
    <path d="M28 17h13l5-7h17l5 7h9q4 0 4 5v18q0 4-4 4H28Z" fill="url(#housing)"/>
    <rect x="24" y="15" width="16" height="30" rx="5" fill="url(#grip)"/>
    <rect x="26" y="12" width="11" height="4" rx="1" fill="#181818"/>
    <path d="M49 14h11" stroke="#eee" strokeWidth="2"/>
    <Lens x={56} y={32} r={17}/>
    <circle className="film-light" cx="76" cy="22" r="2.6" fill="#ff433d"/>
  </svg>
}

function Drone(){
  return <svg viewBox="0 0 130 100">
    <defs>
      <linearGradient id="alloy" x2=".2" y2="1"><stop stopColor="#e0ded7"/><stop offset=".42" stopColor="#a3a29d"/><stop offset=".55" stopColor="#666664"/><stop offset="1" stopColor="#303132"/></linearGradient>
    </defs>
    <path d="M36 31 65 48 94 31M22 59 65 45 108 59" stroke="#343333" strokeWidth="8" fill="none"/>
    <path d="M36 28 65 45 94 28M22 56 65 42 108 56" stroke="#95948e" strokeWidth="5" fill="none"/>
    <path d="M22 58l3 13m83-13-3 13" stroke="#282829" strokeWidth="4"/>
    <path d="M48 43 55 28H75L82 43 78 61 65 66 52 61Z" fill="url(#alloy)" stroke="#424242"/>
    <path d="M50 44 57 31H73L80 44 75 49H55Z" fill="#bdbdb7"/>
    <path d="M51 48l9 4-3 4h-5m27-8-9 4 3 4h5" fill="#1b1b1b"/>
    <rect x="54" y="56" width="22" height="17" rx="5" fill="url(#grip)"/>
    <Lens x={65} y={65} r={8}/>
    {[[36,23],[94,23],[22,51],[108,51]].map(([x,y],i)=>
      <g key={x} transform={`translate(${x} ${y})`}>
        <rect x="-5" y="0" width="10" height="10" rx="3" fill="url(#grip)"/>
        <g transform="scale(1 .32)">
          <circle r="22" fill="#242526" opacity=".1"/>
          <g className={'rotor-spin rotor-'+i}>
            <path d="M0 0Q-4-6-22-2Q-21 3 0 1Q4 6 22 2Q21-3 0-1Z" fill="#101013"/>
            <path d="M-19-3v4m38-2v4" stroke="#b89554" strokeWidth="2"/>
          </g>
        </g>
        <ellipse rx="3" ry="2" fill="#555"/>
      </g>)}
  </svg>
}

export default function Equipment({index}:{index:number}){
  return <i aria-hidden="true" className={'gear gear-'+index}>
    {index===0?<PhotoCamera/>:index===1?<Gimbal/>:index===2?<Drone/>:index===3?<b className="phone-shell"><b className="phone-screen"/></b>:null}
  </i>
}

