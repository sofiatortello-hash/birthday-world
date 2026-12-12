"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Guest = {
  presetId?: string;
  category?: string;
  icon?: string;
  name: string;
  relationship: string;
  age: string;
  personality: string;
  skin: string;
  hair: string;
  eyes: string;
  clothes: string;
};

const defaultGuest: Guest = {
  name: "",
  relationship: "Friend",
  age: "Adult",
  personality: "Happy",
  skin: "#e8b894",
  hair: "#56372a",
  eyes: "#654321",
  clothes: "#779b83",
};

const presets: Guest[] = [
  { ...defaultGuest, presetId: "preset-1", name: "Lily", category: "Humans", icon: "🌻", personality: "Happy", clothes: "#e8bc65", hair: "#b85c38" },
  { ...defaultGuest, presetId: "preset-2", name: "Oliver", category: "Humans", icon: "🎩", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-3", name: "Luna", category: "Humans", icon: "🌙", personality: "Quiet", clothes: "#d99da5", hair: "#8b6caf" },
  { ...defaultGuest, presetId: "preset-4", name: "Theo", category: "Humans", icon: "🧭", personality: "Adventurous", clothes: "#779b83", hair: "#292929" },
  { ...defaultGuest, presetId: "preset-5", name: "Grandma Rose", category: "Humans", icon: "👵", personality: "Shy", clothes: "#a58bc2", age: "Senior", hair: "#dddddd" },
  { ...defaultGuest, presetId: "preset-6", name: "Grandpa Arthur", category: "Humans", icon: "👴", personality: "Mysterious", clothes: "#b97979", age: "Senior", hair: "#dddddd" },
  { ...defaultGuest, presetId: "preset-7", name: "Baker Ben", category: "Humans", icon: "🥐", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-8", name: "Pirate Pearl", category: "Humans", icon: "🏴‍☠️", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-9", name: "Artist Iris", category: "Humans", icon: "🎨", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-10", name: "Chef Coco", category: "Humans", icon: "👨‍🍳", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-11", name: "Knight Rowan", category: "Humans", icon: "🛡️", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-12", name: "Explorer Finn", category: "Humans", icon: "🗺️", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-13", name: "Florist Daisy", category: "Humans", icon: "💐", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-14", name: "Professor Maple", category: "Humans", icon: "📚", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-15", name: "Little Mia", category: "Humans", icon: "🧒", personality: "Quiet", clothes: "#d99da5", age: "Child" },
  { ...defaultGuest, presetId: "preset-16", name: "Skater Max", category: "Humans", icon: "🛹", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-17", name: "Musician Jazz", category: "Humans", icon: "🎸", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-18", name: "Detective Ash", category: "Humans", icon: "🔎", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-19", name: "Farmer Hazel", category: "Humans", icon: "🌾", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-20", name: "Captain Blue", category: "Humans", icon: "⚓", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-21", name: "Doctor Fern", category: "Humans", icon: "🩺", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-22", name: "Clown Pip", category: "Humans", icon: "🤡", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-23", name: "Gardener Olive", category: "Humans", icon: "🌱", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-24", name: "Librarian June", category: "Humans", icon: "📖", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-25", name: "Tiny Rex", category: "Animals & dinosaurs", icon: "🦖", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-26", name: "Triceratops Trixie", category: "Animals & dinosaurs", icon: "🦕", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-27", name: "Bronto Bean", category: "Animals & dinosaurs", icon: "🦕", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-28", name: "Raptor Ruby", category: "Animals & dinosaurs", icon: "🦖", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-29", name: "Stego Spike", category: "Animals & dinosaurs", icon: "🦕", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-30", name: "Capybara Carl", category: "Animals & dinosaurs", icon: "🦫", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-31", name: "Cat Mochi", category: "Animals & dinosaurs", icon: "🐈", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-32", name: "Dog Biscuit", category: "Animals & dinosaurs", icon: "🐕", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-33", name: "Frog Pickles", category: "Animals & dinosaurs", icon: "🐸", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-34", name: "Duck Waffles", category: "Animals & dinosaurs", icon: "🦆", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-35", name: "Penguin Pebble", category: "Animals & dinosaurs", icon: "🐧", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-36", name: "Fox Maple", category: "Animals & dinosaurs", icon: "🦊", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-37", name: "Bear Honey", category: "Animals & dinosaurs", icon: "🐻", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-38", name: "Rabbit Clover", category: "Animals & dinosaurs", icon: "🐇", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-39", name: "Turtle Shelly", category: "Animals & dinosaurs", icon: "🐢", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-40", name: "Dragon Ember", category: "Magic", icon: "🐉", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-41", name: "Fairy Faye", category: "Magic", icon: "🧚", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-42", name: "Ghost Boo", category: "Magic", icon: "👻", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-43", name: "Wizard Moss", category: "Magic", icon: "🧙", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-44", name: "Mushroom Momo", category: "Magic", icon: "🍄", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-45", name: "Unicorn Nova", category: "Magic", icon: "🦄", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-46", name: "Mermaid Coral", category: "Magic", icon: "🧜", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-47", name: "Forest Spirit", category: "Magic", icon: "🌿", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-48", name: "Moon Witch", category: "Magic", icon: "🌙", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-49", name: "Little Golem", category: "Magic", icon: "🪨", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-50", name: "Cloud Sprite", category: "Magic", icon: "☁️", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-51", name: "Phoenix Sunny", category: "Magic", icon: "🔥", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-52", name: "Burger Bob", category: "Oddballs", icon: "🍔", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-53", name: "Potato Pete", category: "Oddballs", icon: "🥔", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-54", name: "Alien Zog", category: "Oddballs", icon: "👽", personality: "Mysterious", clothes: "#b97979" },
  { ...defaultGuest, presetId: "preset-55", name: "Robot Bolt", category: "Oddballs", icon: "🤖", personality: "Happy", clothes: "#e8bc65" },
  { ...defaultGuest, presetId: "preset-56", name: "Toast Tim", category: "Oddballs", icon: "🍞", personality: "Funny", clothes: "#658cb8" },
  { ...defaultGuest, presetId: "preset-57", name: "Disco Banana", category: "Oddballs", icon: "🍌", personality: "Quiet", clothes: "#d99da5" },
  { ...defaultGuest, presetId: "preset-58", name: "Walking Cake", category: "Oddballs", icon: "🎂", personality: "Adventurous", clothes: "#779b83" },
  { ...defaultGuest, presetId: "preset-59", name: "Sentient Sock", category: "Oddballs", icon: "🧦", personality: "Shy", clothes: "#a58bc2" },
  { ...defaultGuest, presetId: "preset-60", name: "Business Goose", category: "Oddballs", icon: "🪿", personality: "Mysterious", clothes: "#b97979" },
];

export default function GuestsPage() {
  const [guestsKey, setGuestsKey] = useState("birthdayWorldGuests");
  const [saveError, setSaveError] = useState(false);
  const [limit, setLimit] = useState(5);
  const [ready, setReady] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [guest, setGuest] = useState<Guest>(defaultGuest);
  const [mode, setMode] = useState("preset");
  const [completed, setCompleted] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filteredPresets = presets.filter((person) =>
    (category === "All" || person.category === category) &&
    `${person.name} ${person.personality} ${person.category}`.toLowerCase().includes(search.trim().toLowerCase())
  );
  function isSelected(person: Guest) {
    return guests.some((g) => g.presetId === person.presetId && !!person.presetId || (!g.presetId && g.name.toLowerCase() === person.name.toLowerCase()));
  }

  useEffect(() => {
    try {
      const profile = localStorage.getItem(
        "birthdayWorldProfile"
      );

      if (profile) {
        const data = JSON.parse(profile);
        const count = Number(data.guests);

        if (Number.isInteger(count) && count >= 0 && count <= 20) {
          setLimit(count);
          setHasProfile(true);

          const key = typeof data.gameId === "string" ? `birthdayWorldGuests:${data.gameId}` : "birthdayWorldGuests";
          setGuestsKey(key);
          const saved = localStorage.getItem(key);

          if (saved) {
            const list = JSON.parse(saved);
            if (Array.isArray(list)) {
              setGuests(list.slice(0, count));
            }
          }
        }
      }
    } catch {
      setHasProfile(false);
    }

    setReady(true);
  }, []);

  function addGuest(newGuest: Guest, custom = false) {
    if (guests.length >= limit || !newGuest.name.trim() || (!custom && newGuest.presetId && isSelected(newGuest))) {
      return;
    }

    setGuests([
      ...guests,
      { ...newGuest, name: newGuest.name.trim() },
    ]);

    setGuest({ ...defaultGuest });
  }

  function saveGuests() {
    try {
      localStorage.setItem(guestsKey, JSON.stringify(guests));
      setSaveError(false);
      setCompleted(true);
    } catch {
      setSaveError(true);
    }
  }

  const fieldStyle =
    "w-full border-2 border-[#d9ad83] bg-[#38334b] p-3 text-white";

  const buttonStyle =
    "border-2 border-[#f5d5a3] bg-[#b97979] px-5 py-3 font-bold text-white hover:bg-[#ca898b] disabled:opacity-40";

  return (
    <main
      className="relative min-h-screen bg-cover bg-center bg-fixed p-6"
      style={{
        backgroundImage:
          "url('/assets/backgrounds/birthday-town.png')",
      }}
    >
      <div className="fixed inset-0 bg-black/50" />

      <div className="relative mx-auto max-w-4xl border-4 border-[#d9ad83] bg-[#29283d]/95 p-6 text-[#f5d5a3] sm:p-8">

        <p className="mb-3 text-center text-xs tracking-widest">
          ✦ YOUR BIRTHDAY PARTY ✦
        </p>

        <h1 className="mb-3 text-center text-4xl font-black">
          Choose your guests
        </h1>

        <p className="mb-8 text-center text-[#d99da5]">
          Who will celebrate with you?
        </p>

        {!ready ? (
          <p className="text-center">Loading...</p>
        ) : !hasProfile ? (
          <Link href="/setup" className="block text-center underline">
            Create your profile first
          </Link>
        ) : completed ? (
          <div className="space-y-6 text-center">
            <h2 className="text-3xl font-bold">
              Your guests are ready!
            </h2>

            <p>{guests.length} guests will join your adventure.</p>

            <Link href="/play?mode=party" className={buttonStyle}>
              EXPLORE BIRTHDAY TOWN
            </Link>

            <button
              className={buttonStyle}
              onClick={() => setCompleted(false)}
            >
              EDIT GUESTS
            </button>

            <Link href="/" className="block underline">
              Back to main menu
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 border border-[#d9ad83] p-4 text-center">
              Guests selected: {guests.length} / {limit}
            </div>

            {limit > 0 && (
              <>
                <div className="mb-6 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setMode("preset")}
                    className={buttonStyle}
                  >
                    PRE-MADE
                  </button>

                  <button
                    onClick={() => setMode("custom")}
                    className={buttonStyle}
                  >
                    CREATE GUEST
                  </button>
                </div>

                {mode === "preset" ? (
                  <div>
                    <div className="mb-4 grid gap-3 sm:grid-cols-2">
                      <input aria-label="Search guests" placeholder="Search guests..." className={fieldStyle} value={search} onChange={(e) => setSearch(e.target.value)} />
                      <select aria-label="Guest category" className={fieldStyle} value={category} onChange={(e) => setCategory(e.target.value)}>
                        { ["All", "Humans", "Animals & dinosaurs", "Magic", "Oddballs"].map((c) => <option key={c}>{c}</option>) }
                      </select>
                    </div>
                    <p className="mb-3">{filteredPresets.length} characters available</p>
                    <div className="grid max-h-[520px] grid-cols-2 gap-4 overflow-y-auto sm:grid-cols-4">
                    {filteredPresets.map((person) => (
                      <div
                        key={person.name}
                        className="border-2 border-[#d9ad83] bg-[#38334b] p-4 text-center"
                      >
                        <div
                          className="mx-auto mb-3 flex h-20 w-16 items-center justify-center border-4 border-[#17182c] text-3xl"
                          style={{
                            backgroundColor: person.clothes,
                          }}
                        >
                      {Array.from(
  { length: 60 },
  (_, i) => `preset-${i + 1}`
).includes(String(person.presetId)) ? (
  <img
    src={`/assets/characters/${person.presetId}.png`}
    alt={person.name}
    className="h-full w-full object-contain"
    style={{ imageRendering: "pixelated" }}
  />
) : (
  person.icon || "★"
)}
                        </div>

                        <h2 className="font-bold">
                          {person.name}
                        </h2>

                        <p className="mb-3 text-xs text-[#d99da5]">
                          {person.personality}
                        </p>

                        <button
                          disabled={guests.length >= limit || isSelected(person)}
                          onClick={() => addGuest(person)}
                          className={buttonStyle}
                        >
                          {isSelected(person) ? "ADDED" : "ADD"}
                        </button>
                      </div>
                    ))}
                    </div>
                  </div>
                ) : (
                  <form
                    className="space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      addGuest({...guest, presetId: guest.presetId ?? "preset-5"}, true);
                    }}
                  >
                    <fieldset>
                      <legend className="font-bold">Guest appearance</legend>
                      <img src={`/assets/characters/${guest.presetId ?? "preset-5"}.png`} alt="Guest preview" className="mx-auto h-28 w-28 object-contain [image-rendering:pixelated]" />
                      <div className="grid max-h-48 grid-cols-5 gap-2 overflow-y-auto sm:grid-cols-8">
                        {presets.map(person=><button type="button" key={person.presetId} aria-label={person.name} aria-pressed={(guest.presetId ?? "preset-5")===person.presetId} onClick={()=>setGuest(old=>({...old,presetId:person.presetId}))} className={`rounded border-2 p-1 ${(guest.presetId ?? "preset-5")===person.presetId?"border-[#f5d5a3] bg-[#79536a]":"border-[#64516a]"}`}><img loading="lazy" src={`/assets/characters/${person.presetId}.png`} alt="" className="h-12 w-full object-contain [image-rendering:pixelated]" /></button>)}
                      </div>
                      <p className="mt-2 text-xs text-[#d99da5]">Individual color fields are saved but do not recolor the in-game sprite yet.</p>
                    </fieldset>
                    <label className="block">
                      Guest name
                      <input
                        className={fieldStyle}
                        value={guest.name}
                        required
                        maxLength={30}
                        onChange={(e) =>
                          setGuest({
                            ...guest,
                            name: e.target.value,
                          })
                        }
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label>
                        Relationship
                        <select
                          className={fieldStyle}
                          value={guest.relationship}
                          onChange={(e) =>
                            setGuest({
                              ...guest,
                              relationship: e.target.value,
                            })
                          }
                        >
                          <option>Friend</option>
                          <option>Family</option>
                          <option>Partner</option>
                          <option>Other</option>
                        </select>
                      </label>

                      <label>
                        Age
                        <select
                          className={fieldStyle}
                          value={guest.age}
                          onChange={(e) =>
                            setGuest({
                              ...guest,
                              age: e.target.value,
                            })
                          }
                        >
                          <option>Child</option>
                          <option>Teenager</option>
                          <option>Adult</option>
                          <option>Senior</option>
                        </select>
                      </label>
                    </div>

                    <label className="block">
                      Personality
                      <select
                        className={fieldStyle}
                        value={guest.personality}
                        onChange={(e) =>
                          setGuest({
                            ...guest,
                            personality: e.target.value,
                          })
                        }
                      >
                        <option>Happy</option>
                        <option>Shy</option>
                        <option>Funny</option>
                        <option>Quiet</option>
                        <option>Adventurous</option>
                        <option>Mysterious</option>
                      </select>
                    </label>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {(
                        ["skin", "hair", "eyes", "clothes"] as const
                      ).map((field) => (
                        <label
                          key={field}
                          className="capitalize"
                        >
                          {field}
                          <input
                            type="color"
                            value={guest[field]}
                            onChange={(e) =>
                              setGuest({
                                ...guest,
                                [field]: e.target.value,
                              })
                            }
                            className="mt-2 h-12 w-full cursor-pointer"
                          />
                        </label>
                      ))}
                    </div>

                    <button
                      type="submit"
                      disabled={
                        !guest.name.trim() ||
                        guests.length >= limit
                      }
                      className={`${buttonStyle} w-full`}
                    >
                      ADD GUEST
                    </button>
                  </form>
                )}
              </>
            )}

            <h2 className="mb-4 mt-8 text-2xl font-bold">
              Your guest list
            </h2>

            {guests.length === 0 && (
              <p className="text-[#d99da5]">
                No guests added yet.
              </p>
            )}

            <div className="space-y-3">
              {guests.map((person, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border border-[#d9ad83] bg-[#38334b] p-3"
                >
                  <div className="flex items-center gap-3">
                    <img src={`/assets/characters/${person.presetId ?? "preset-5"}.png`} alt="" className="h-14 w-14 object-contain [image-rendering:pixelated]" />
                    <div>
                    <p className="font-bold">{person.name}</p>

                    <p className="text-sm text-[#d99da5]">
                      {person.relationship} · {person.personality}
                    </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      setGuests(
                        guests.filter((_, i) => i !== index)
                      )
                    }
                    className="text-sm text-[#f0a0a0] underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {saveError && <p role="alert" className="mt-4">Your guests could not be saved. Check that browser storage is enabled and try again.</p>}
            <button
              onClick={saveGuests}
              className={`${buttonStyle} mt-8 w-full`}
            >
              {guests.length ? "CONFIRM GUESTS" : "PLAY WITHOUT GUESTS"}
            </button>

            <Link
              href="/setup"
              className="mt-5 block text-center underline"
            >
              Back to profile
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
