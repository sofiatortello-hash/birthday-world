
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SetupPage() {
  const router = useRouter();
  const [gameId, setGameId] = useState<string>();
  const [newGame, setNewGame] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [avatar, setAvatar] = useState("preset-5");
  const [avatarTone,setAvatarTone]=useState("ffffff");
  const [appearanceMode, setAppearanceMode] = useState<"preset" | "custom">("preset");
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

        setGameId(profile.gameId);
        setName(profile.name || "");
        setAvatarTone(["ffffff","ffe4d2","dceaff","ffe6f4","e3ffdc"].includes(profile.avatarTone)?profile.avatarTone:"ffffff");
        setAppearanceMode(profile.appearanceMode === "custom" ? "custom" : "preset");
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

            <img src={`/assets/characters/${avatar}.png`} alt="Your character" className="mx-auto h-28 w-28 object-contain [image-rendering:pixelated]" />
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
                <p className="text-sm text-[#d99da5]">Choose a ready-made character. Individual hair and clothing options are not available yet.</p>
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
