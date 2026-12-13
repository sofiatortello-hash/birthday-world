
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { normalizeAppearance, type IllustratedAppearance } from "../character/profile";
import { starterLook, illustratedCatalog } from "../character/layers";
import IllustratedEditor from "../character/IllustratedEditor";
import IllustratedPreview from "../character/IllustratedPreview";

const colors={skin:"#e8b894",hair:"#56372a",eyes:"#654321",clothes:"#779b83"};
type Colors=typeof colors;
const fringes=["M9 7h14v5h-7V9h-3v4H9z","M9 7h14v3H9z","M9 7h14v5h-4V9h-5v5H9z","M9 7h14v4h-5v3h-4v-3H9z","M9 7h14v6h-3V9h-8v4H9z","M9 7h14v3h-3v4h-3v-3h-8z","M6 5h20v20h-4V10H10v15H6z","M8 4h16v7H8z","M10 1h12v5H10zM8 5h16v6H8z","M5 7h5v17H5zM22 7h5v17h-5zM9 5h14v6H9z","M6 3h5v4H6zM21 3h5v4h-5zM8 5h16v7H8z","M8 3h4v3h4V2h4v4h4v6H8z","M7 5h18v7h-4V9h-8v4H7z","M8 4h16v4h2v7h-4V9H8z","M9 3h14v3h3v7h-5V8H9z","M6 5h20v17h-3V10H9v12H6z","M8 4h16v7h-6V8h-3v4H8z","M9 3h5v2h4V3h5v4h3v6h-4V9H9z","M6 5h20v9h-3V9H9v5H6z","M8 3h16v3h3v8h-4V8H8z","M7 4h18v8h-5V9h-5v5H7z","M5 6h5v20H5zM22 6h5v20h-5zM9 4h14v7H9z","M8 4h16v5h-4v4h-4V9H8z","M10 1h12v4H10zM7 5h18v7H7z","M6 3h6v5H6zM20 3h6v5h-6zM8 6h16v6H8z","M7 4h18v6h-3v5h-3V9H7z","M8 3h16v8h-4V8h-8v5H8z","M5 5h5v18H5zM9 4h15v7H9zM23 8h4v14h-4z","M7 5h18v5h-6v4h-3v-4H7z","M8 2h5v4h4V2h5v4h4v7h-4V9H8z"];
const outfits=["M11 25h10v11H11zM8 26h3v5H8zM21 26h3v5h-3z","M11 25h10v5h3v6H8v-6h3z","M11 25h10v8H11zM10 33h5v4h-5zM17 33h5v4h-5z","M10 25h12v11H10zM7 26h3v8H7zM22 26h3v8h-3z","M11 25h10v11H11zM8 25h3v9H8zM21 25h3v9h-3z","M10 25h12v6H10zM9 31h6v5H9zM17 31h6v5h-6z","M12 25h8v5h3v7H9v-7h3z","M10 25h12v12H10zM7 26h3v7H7zM22 26h3v7h-3z","M11 25h10v12H11zM8 27h3v4H8zM21 27h3v4h-3z","M10 25h12v9H10zM12 34h3v3h-3zM17 34h3v3h-3z","M9 25h14v6H9zM11 31h10v6H11z","M11 25h10v5h2v7H9v-7h2z","M10 25h12v12H10zM6 26h4v4H6zM22 26h4v4h-4z","M11 25h10v7H11zM8 32h16v5H8z","M10 25h12v11H10zM8 25h2v10H8zM22 25h2v10h-2z","M10 25h12v8H10zM8 26h2v6H8zM22 26h2v6h-2zM9 33h14v4H9z","M11 25h10v12H11zM7 26h4v5H7zM21 26h4v5h-4z","M12 25h8v6h2v3h2v3H8v-3h2v-3h2z","M10 25h12v12H10zM8 26h2v10H8zM22 26h2v10h-2z","M9 25h14v9H9zM11 34h4v3h-4zM17 34h4v3h-4z","M10 25h12v9H10zM8 26h2v5H8zM22 26h2v5h-2zM9 34h14v3H9z","M11 25h10v12H11zM7 26h4v9H7zM21 26h4v9h-4z","M12 25h8v5h2v3h2v4H8v-4h2v-3h2z","M9 25h14v7H9zM11 32h4v5h-4zM17 32h4v5h-4z","M10 25h12v12H10zM6 26h4v6H6zM22 26h4v6h-4z"];
const outfitDetails=["M15 27h2v2h-2z","M10 33h12v1H10z","M11 30h10v1H11z","M15 25h2v11h-2z","M11 28h3v3h-3zM18 28h3v3h-3z","M10 26h12v1H10z","M12 29h8v1h-8z","M15 26h2v10h-2z","M12 25h2v6h-2zM18 25h2v6h-2z","M15 25h2v5h-2z","M10 29h12v1H10z","M13 26h6v1h-6z","M10 26h12v2H10z","M11 32h10v1H11z","M11 28h10v2H11z","M10 29h12v1H10zM10 34h12v1H10z","M12 26h8v2h-8zM15 29h2v5h-2z","M12 28h8v1h-8zM10 34h12v1H10z","M12 25h2v10h-2zM18 25h2v10h-2z","M11 27h3v3h-3zM18 27h3v3h-3z","M10 27h12v2H10zM15 30h2v4h-2z","M12 26h2v10h-2zM18 26h2v10h-2z","M12 29h8v2h-8zM10 35h12v1H10z","M10 27h12v1H10zM11 29h3v2h-3z","M15 25h2v11h-2zM10 29h3v2h-3z"];
const accessories=["","M7 4h18v3H7zM10 0h12v4H10z","M10 15h5v4h-5zM17 15h5v4h-5zM15 16h2v1h-2z","M8 2h3v3h3V1h4v4h3V2h3v6H8z","M19 4h5v5h-5zM25 4h4v5h-4zM24 5h1v3h-1z","M7 3h18v4H7z","M9 23h14v3H9zM20 26h3v7h-3z","M5 12h3v8H5zM24 12h3v8h-3zM8 3h16v2H8z","M7 5h18v3H7zM10 1h12v4H10zM22 8h6v2h-6z","M14 24h4v3h-4zM11 23h3v5h-3zM18 23h3v5h-3z","M23 8h3v3h-3zM22 7h5v1h-5zM22 11h5v1h-5z","M6 7h3v3H6zM23 7h3v3h-3zM7 5h18v2H7z","M10 15h5v3h-5zM17 15h5v3h-5zM15 15h2v1h-2z","M9 23h14v2H9zM15 25h2v3h-2z","M21 5h2v5h-2zM19 7h6v1h-6z","M7 3h18v3H7zM11 1h10v2H11zM5 6h22v1H5z"];
const accessoryColors=["#d9ad83","#302639","#302639","#e8bc65","#d99da5","#a58bc2","#b97979","#658cb8","#779b83","#d99da5","#e8bc65","#e8bc65","#658cb8","#d9ad83","#d99da5","#779b83"];
function CustomPreview({c,style=0,outfit=0,accessory=0}:{c:Colors;style?:number;outfit?:number;accessory?:number}){
return <svg viewBox="0 0 32 40" className="mx-auto h-40 w-32" shapeRendering="crispEdges" aria-label="Custom pixel character" role="img">
<path fill="#302639" d="M11 2h10v1h4v3h2v5h1v8h-2v4h-4v2h3v2h2v7h-2v3h-3v3h-6v-3h-1v3H9v-3H6v-3H5v-7h2v-2h3v-2H6v-4H4v-8h1V6h2V3h4z"/>
<path fill="#302639" stroke="#302639" strokeWidth="1" d={[6,9,15,21,27].includes(style)?"M5 8h5v19H5zM22 8h5v19h-5z":[8,23].includes(style)?"M11 0h10v5H11z":[10,24].includes(style)?"M5 2h7v6H5zM20 2h7v6h-7z":""}/>
<path fill={c.hair} d={[6,9,15,21,27].includes(style)?"M5 8h5v19H5zM22 8h5v19h-5z":[8,23].includes(style)?"M11 0h10v5H11z":[10,24].includes(style)?"M5 2h7v6H5zM20 2h7v6h-7z":""}/>
<path fill={c.hair} d={style===7||style===8||style===11?"M9 4h14v3h2v5H7V7h2z":"M9 4h14v3h2v14h-3V11H10v10H7V7h2z"}/>
<path fill={c.skin} d="M10 10h12v2h2v5h1v3h-3v2h-3v2h-1v3h-4v-3h-1v-2h-3v-2H7v-3h1v-5h2zM7 28h4v6H8v-1H7zM21 28h4v5h-1v1h-3z"/>
<path fill={c.hair} d={fringes[style]??fringes[0]}/>
<path fill="#ffffff" opacity="0.22" d={[6,9,15,21,27].includes(style)?"M6 12h2v9H6zM24 12h2v9h-2z":[8,23].includes(style)?"M12 2h8v1h-8z":[10,24].includes(style)?"M7 4h3v1H7zM22 4h3v1h-3z":"M10 8h3v1h-3zM19 7h3v1h-3z"}/>
<path fill={c.eyes} d="M11 14h3v1h1v3h-4zM18 14h3v4h-4v-3h1z"/>
<path fill="#302639" d="M10 14h4v1h-4zM18 14h4v1h-4z"/><path fill="#ffffff" opacity="0.55" d="M13 17h1v1h-1zM20 17h1v1h-1z"/>
<path fill="#9c555c" opacity="0.38" d="M10 18h2v2h-2zM20 18h2v2h-2z"/>
<path fill="#eaa4a1" opacity="0.55" d="M9 18h3v1H9zM20 18h3v1h-3z"/>
<path fill="#ffffff" opacity="0.85" d="M12 15h1v1h-1zM18 15h1v1h-1z"/>
<path fill="#ffffff" opacity="0.18" d="M10 6h9v1h-9zM9 7h3v1H9z"/>
<path fill="#ffffff" opacity="0.24" d="M12 4h7v1h-7zM9 8h2v2H9zM20 5h3v1h-3z"/><path fill="#302639" opacity="0.23" d="M7 10h1v8H7zM24 10h1v8h-1z"/>
<path fill="#302639" opacity="0.15" d="M10 21h12v2h-4v3h-4v-3h-4z"/>
<path fill="#302639" opacity="0.22" d="M8 13h1v5H8zM23 13h1v5h-1zM10 21h2v1h-2zM20 21h2v1h-2z"/>
<path fill="#fff4df" opacity="0.35" d="M10 12h2v1h-2zM13 11h5v1h-5z"/>
<path fill="#b86d70" d="M15 20h2v1h-2z"/>
<path fill="#a75f68" opacity="0.65" d="M14 19h1v1h-1zM17 19h1v1h-1z"/>
<path fill="#fff4df" opacity="0.65" d="M15 19h1v1h-1z"/>
<path fill={c.clothes} d={outfits[outfit]??outfits[0]}/>
<path fill="#f5d5a3" d={outfitDetails[outfit]??outfitDetails[0]}/>
<path fill="#fff4df" opacity="0.65" d={[6,11,17,22].includes(outfit)?"M12 32h1v3h-1zM19 32h1v3h-1zM10 35h12v1H10z":[3,7,14,18,21,24].includes(outfit)?"M12 27h1v7h-1zM19 27h1v7h-1zM15 30h2v1h-2zM15 33h2v1h-2z":"M12 29h2v1h-2zM18 29h2v1h-2zM12 34h2v1h-2zM18 34h2v1h-2z"}/>
<path fill="#302639" opacity="0.18" d="M11 32h10v2H11zM11 34h2v2h-2zM19 34h2v2h-2z"/>
<path fill="#ffffff" opacity="0.18" d="M12 26h3v1h-3zM12 27h1v3h-1z"/>
<path fill="#ffffff" opacity="0.18" d="M10 28h1v3h-1zM21 28h1v2h-1z"/><path fill="#302639" opacity="0.18" d="M10 31h1v2h-1zM21 31h1v2h-1z"/>
<path fill="#302639" d="M11 36h4v3h-4zM17 36h4v3h-4z"/>
<path fill="#786176" d="M11 36h3v1h-3zM17 36h3v1h-3z"/>
<path fill="#d9ad83" d="M12 37h1v1h-1zM18 37h1v1h-1z"/>
<path fill="#ffffff" opacity="0.22" d="M11 38h3v1h-3zM17 38h3v1h-3z"/>
<path fill={accessoryColors[accessory]} d={accessories[accessory]??""}/>
</svg>}
export default function SetupPage() {
  const router = useRouter();
  const [gameId, setGameId] = useState<string>();
  const [newGame, setNewGame] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [avatar, setAvatar] = useState("preset-5");
  const [accessory,setAccessory]=useState(0);
  const [outfit,setOutfit]=useState(0);
  const [hairStyle,setHairStyle]=useState(0);
  const [customColors,setCustomColors]=useState<Colors>(colors);
  const [avatarTone,setAvatarTone]=useState("ffffff");
  const [illustratedAppearance,setIllustratedAppearance]=useState<IllustratedAppearance>({version:1,look:{...starterLook}});
  const [appearanceMode, setAppearanceMode] = useState<"preset" | "custom" | "illustrated">("preset");
  const [avatarFilter, setAvatarFilter] = useState("all");
  const [name, setName] = useState("");
  const [birthday, setBirthday] = useState("");
  const [guests, setGuests] = useState<string>("5");
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const startingNew = new URLSearchParams(window.location.search).get("new") === "1";
    setNewGame(startingNew);
    if (startingNew) {
      setReady(true);
      return;
    }
    try {
      const stored = localStorage.getItem(
        "birthdayWorldProfile"
      );

      if (stored) {
        const profile = JSON.parse(stored);

        setIllustratedAppearance(profile.illustratedAppearance ? normalizeAppearance(profile.illustratedAppearance) : {version:1,look:{...starterLook}});
        setGameId(profile.gameId);
        setName(profile.name || "");
        setAvatarTone(["ffffff","ffe4d2","dceaff","ffe6f4","e3ffdc"].includes(profile.avatarTone)?profile.avatarTone:"ffffff");
        setAccessory(Number.isInteger(profile.accessory)&&profile.accessory>=0&&profile.accessory<16?profile.accessory:0);
        setOutfit(Number.isInteger(profile.outfit)&&profile.outfit>=0&&profile.outfit<25?profile.outfit:0);
        setHairStyle(Number.isInteger(profile.hairStyle)&&profile.hairStyle>=0&&profile.hairStyle<30?profile.hairStyle:0);
        setCustomColors(Object.fromEntries(Object.entries(colors).map(([k,v])=>[k,typeof profile.customColors?.[k]==="string" && /^#[0-9a-f]{6}$/i.test(profile.customColors[k])?profile.customColors[k]:v])) as Colors);
        setAppearanceMode(profile.appearanceMode === "illustrated" ? "illustrated" : profile.appearanceMode === "custom" ? "custom" : "preset");
        setAvatar(typeof profile.avatar === "string" && /^preset-([1-9]|[1-5][0-9]|60)$/.test(profile.avatar) ? profile.avatar : "preset-5");
        setBirthday(profile.birthday || "");
        const count = profile.guests;
        setGuests(typeof count === "number" && Number.isInteger(count) && count >= 0 && count <= 20 ? String(count) : "5");
        setSaved(true);
      }
    } catch {
      setSaved(false);
    }

    setReady(true);
  }, []);

  function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const values = new FormData(e.currentTarget);
    const name = String(values.get("name") ?? "").trim();
    const birthday = String(values.get("birthday") ?? "");
    const rawGuests = String(values.get("guests") ?? "").trim();
    if (rawGuests === "") return;
    const guests = Number(rawGuests);

    if (!name || !birthday) return;

    if (
      !Number.isInteger(guests) ||
      guests < 0 ||
      guests > 20
    ) return;

    const profile = {
      name,
      avatar,
      avatarTone,
      appearanceMode,
      illustratedAppearance,
      customColors,
      hairStyle,
      outfit,
      accessory,
      birthday,
      guests,
      gameId: newGame ? crypto.randomUUID() : gameId,
    };

    try {
      localStorage.setItem("birthdayWorldProfile", JSON.stringify(profile));
      setSaveError(false);
    } catch {
      setSaveError(true);
      return;
    }

    if (newGame) {
      router.push("/guests");
      return;
    }

    setName(name);
    setBirthday(birthday);
    setGuests(String(guests));
    setSaved(true);
  }

  const buttonStyle =
    "block w-full border-2 border-[#f5d5a3] bg-[#b97979] p-4 text-center font-bold tracking-wider text-white transition hover:bg-[#ca898b]";

  const inputStyle =
    "mt-2 w-full border-2 border-[#d9ad83] bg-[#38334b] p-3 text-white";

  return (
    <main
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('/assets/backgrounds/birthday-town.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 w-full max-w-lg border-4 border-[#d9ad83] bg-[#29283d]/95 p-8 text-[#f5d5a3] shadow-[8px_8px_0px_#17182c]">

        <p className="mb-5 text-center text-xs tracking-[0.3em]">
          ✦ YOUR STORY BEGINS ✦
        </p>

        {!ready ? (
          <p className="text-center">Loading...</p>
        ) : saved ? (
          <div className="space-y-6 text-center">

            <h1 className="text-4xl font-black">
              Welcome, {name}!
            </h1>

            {appearanceMode==="illustrated"?<IllustratedPreview look={illustratedAppearance.look} catalog={illustratedCatalog}/>:appearanceMode==="custom"?<CustomPreview c={customColors} style={hairStyle} outfit={outfit} accessory={accessory}/>:<img src={`/assets/characters/${avatar}.png`} alt="Your character" className="mx-auto h-28 w-28 object-contain [image-rendering:pixelated]" />}
            <p>Your birthday: {birthday}</p>

            <p>Number of guests: {guests}</p>

            <p className="text-[#d99da5]">
              Your little world is waiting for you!
            </p>

            <Link
              href="/guests"
              className={buttonStyle}
            >
              CHOOSE GUESTS
            </Link>

            <Link href="/play?mode=party" className={buttonStyle}>
              RESUME ADVENTURE
            </Link>

            <button
              onClick={() => setSaved(false)}
              className={buttonStyle}
            >
              EDIT PROFILE
            </button>

            <Link
              href="/"
              className="block underline"
            >
              Back to main menu
            </Link>

          </div>
        ) : (
          <>
            <h1 className="mb-2 text-center text-4xl font-black">
              Create your world
            </h1>

            <p className="mb-8 text-center text-[#d99da5]">
              Every adventure begins with you.
            </p>

            <form
              onSubmit={saveProfile}
              className="space-y-6"
            >

              <label className="block font-bold">
                What is your name?

                <input
                  type="text"
                  name="name"
                  value={name}
                  required
                  maxLength={40}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className={inputStyle}
                />
              </label>

              <label className="block font-bold">
                When is your birthday?

                <input
                  type="date"
                  name="birthday"
                  value={birthday}
                  required
                  onChange={(e) =>
                    setBirthday(e.target.value)
                  }
                  className={inputStyle}
                />
              </label>

              <label className="block font-bold">
                How many guests would you like?

                <input
                  type="number"
                  name="guests"
                  min="0"
                  max="20"
                  step="1"
                  required
                  value={guests}
                  onChange={(e) =>
                    setGuests(e.target.value)
                  }
                  className={inputStyle}
                />

                <span className="mt-2 block text-sm font-normal text-[#d99da5]">
                  You can celebrate alone or invite
                  up to 20 guests.
                </span>
              </label>

              <fieldset className="space-y-3">
                <legend className="font-bold">Choose your character</legend>
                <details className="rounded-xl border border-[#d9ad83] p-3"><summary className="cursor-pointer font-bold">Experimental illustrated wardrobe</summary><p className="my-2 text-sm">Preview an illustrated look and confirm it to use it in gameplay.</p><IllustratedEditor catalog={illustratedCatalog} initialLook={illustratedAppearance.look} onConfirm={look=>{setIllustratedAppearance(normalizeAppearance({version:1,look}));setAppearanceMode("illustrated");}}/></details>
                <div className="flex gap-2">{(["preset","custom","illustrated"] as const).map(mode=><button type="button" key={mode} aria-pressed={appearanceMode===mode} onClick={()=>setAppearanceMode(mode)} className={`rounded border px-3 py-2 ${appearanceMode===mode?"bg-[#79536a]":"border-[#64516a]"}`}>{mode==="preset"?"Illustrated characters":mode==="custom"?"Classic custom editor":"Mix and match (Beta)"}</button>)}</div>
                {appearanceMode==="illustrated"?<div className="rounded-xl border border-[#d9ad83] p-3"><p className="font-bold">Your illustrated character</p><IllustratedPreview look={illustratedAppearance.look} catalog={illustratedCatalog}/><p className="text-sm">Open the illustrated wardrobe above to change your look. Confirm your selection before starting your adventure.</p></div>:appearanceMode==="custom"?<div className="space-y-3"><div className="rounded-xl border border-[#d9ad83] p-3 text-sm"><p className="font-bold">Official Birthday World artwork</p><p>The illustrated collection matches Lily and Oliver. The classic editor is still available while illustrated clothing and hair layers are being developed.</p><button type="button" className="mt-2 rounded border border-[#d9ad83] px-3 py-2" onClick={()=>setAppearanceMode("preset")}>Choose an illustrated character</button></div><CustomPreview c={customColors} style={hairStyle} outfit={outfit} accessory={accessory}/><button type="button" className="w-full rounded border border-[#d9ad83] px-3 py-2" onClick={()=>{const pick=(a:string[])=>a[Math.floor(Math.random()*a.length)];setHairStyle(Math.floor(Math.random()*30));setOutfit(Math.floor(Math.random()*25));setAccessory(Math.floor(Math.random()*16));setCustomColors({skin:pick(["#f7dcc8","#e8b894","#cb946b","#a87350","#805139","#513329"]),hair:pick(["#292329","#56372a","#a85e38","#e8cc83","#bcb6bd","#bd83bc"]),eyes:pick(["#302639","#654321","#57825d","#527fae","#a187b9","#b28b4e"]),clothes:pick(["#779b83","#d99da5","#658cb8","#a58bc2","#e8bc65","#b97979"])});}}>Randomize classic character</button><button type="button" className="w-full rounded border border-[#64516a] px-3 py-2" onClick={()=>{setHairStyle(0);setOutfit(0);setAccessory(0);setCustomColors(colors);}}>Reset appearance</button><label className="block">Hairstyle<select value={hairStyle} onChange={e=>setHairStyle(Number(e.target.value))} className={inputStyle}>{["Side fringe","Short fringe","Swept fringe","Center fringe","Curtain fringe","Asymmetric fringe","Long hair","Short hair","Top bun","Twin tails","Double buns","Spiky hair","Soft waves","Side sweep","Layered bob","Long straight","Side part","Tousled hair","Rounded bob","Fluffy crop","Layered fringe","Long twin tails","Swept bangs","High bun","Twin buns","Deep side fringe","Classic bob","Long layered hair","Asymmetric bangs","Textured spikes"].map((n,i)=><option key={n} value={i}>{n}</option>)}</select></label><label className="block">Outfit<select value={outfit} onChange={e=>setOutfit(Number(e.target.value))} className={inputStyle}>{["Classic","Party dress","Casual shorts","Winter coat","Adventure jacket","Sportswear","Summer dress","Long coat","Overalls","School uniform","Poncho","Evening dress","Festival cape","Skirt outfit","Explorer suit","Garden outfit","Sailor shirt","Tea party dress","Striped cardigan","Workshop uniform","Picnic outfit","Knitted sweater","Ballroom dress","Travel outfit","Artist smock"].map((n,i)=><option key={n} value={i}>{n}</option>)}</select></label><label className="block">Accessory<select value={accessory} onChange={e=>setAccessory(Number(e.target.value))} className={inputStyle}>{["None","Top hat","Glasses","Crown","Hair bow","Headband","Scarf","Headphones","Cap","Bow tie","Flower clip","Decorative headband","Blue sunglasses","Pendant necklace","Star hairpin","Garden hat"].map((n,i)=><option key={n} value={i}>{n}</option>)}</select></label><div className="grid grid-cols-2 gap-3">{(Object.keys(colors) as (keyof Colors)[]).map(k=><label key={k} className="capitalize">{k}<input type="color" value={customColors[k]} onChange={e=>setCustomColors(old=>({...old,[k]:e.target.value}))} className="block h-10 w-full"/></label>)}</div><p className="text-xs">Custom pixel character: your selected colors are used during gameplay.</p></div>:<>
                <img src={`/assets/characters/${avatar}.png`} alt="Selected character" className="mx-auto h-32 w-32 object-contain [image-rendering:pixelated]" />
                <div className="flex flex-wrap gap-2" aria-label="Character collection">
                  {["all","1–20","21–40","41–60"].map(group=><button key={group} type="button" aria-pressed={avatarFilter===group} onClick={()=>setAvatarFilter(group)} className={`rounded border px-3 py-2 ${avatarFilter===group?"border-[#f5d5a3] bg-[#79536a]":"border-[#64516a]"}`}>{group==="all"?"All characters":group}</button>)}
                  <button type="button" className="rounded border border-[#d9ad83] px-3 py-2" onClick={()=>setAvatar(`preset-${1+Math.floor(Math.random()*60)}`)}>Randomize</button>
                </div>
                <fieldset className="flex flex-wrap gap-2">
                  <legend className="text-sm">Overall sprite tint (not skin color)</legend>
                  {["ffffff","ffe4d2","dceaff","ffe6f4","e3ffdc"].map(tone=><button type="button" key={tone} aria-label={`Tint ${tone}`} aria-pressed={avatarTone===tone} onClick={()=>setAvatarTone(tone)} style={{backgroundColor:"#"+tone}} className={`h-9 w-9 rounded-full border-2 ${avatarTone===tone?"border-[#d9ad83] ring-2 ring-white":"border-[#64516a]"}`}/>)}
                </fieldset>
                <p className="text-center text-sm">Character {avatar.slice(7)} of 60</p>
                <div className="grid max-h-64 grid-cols-4 gap-2 overflow-y-auto p-1 sm:grid-cols-6">
                  {Array.from({length:60},(_,i)=>`preset-${i+1}`).filter((_,i)=>avatarFilter==="all" || (avatarFilter==="1–20"?i<20:avatarFilter==="21–40"?i>=20&&i<40:i>=40)).map(id=>(
                    <button key={id} type="button" aria-label={`Character ${id.slice(7)}`} aria-pressed={avatar===id} onClick={()=>setAvatar(id)} className={`rounded border-2 p-1 ${avatar===id?"border-[#f5d5a3] bg-[#79536a]":"border-[#64516a] bg-[#38334b]"}`}>
                      <img loading="lazy" src={`/assets/characters/${id}.png`} alt="" className="h-14 w-full object-contain [image-rendering:pixelated]" />
                    </button>
                  ))}
                </div>
                </>}
              </fieldset>
              {saveError && <p role="alert">Your profile could not be saved. Check that browser storage is enabled and try again.</p>}

              <button
                type="submit"
                className={buttonStyle}
              >
                CONTINUE
              </button>

            </form>

            <Link
              href="/"
              className="mt-6 block text-center underline"
            >
              Back to main menu
            </Link>
          </>
        )}

      </div>
    </main>
  );
}
