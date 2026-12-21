
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {renderIllustratedSprite} from "../character/renderSprite";
import {normalizeAppearance} from "../character/profile";

type Room = "town" | "home" | "bakery" | "forest" | "magic" | "market" | "library" | "florist" | "hall" | "beach" | "mountain" | "mushroom" | "forgotten" | "farm" | "academy" | "astral" | "prehistoric";
type Place = { name: string; x: number; y: number };
const townPlaces: Place[] = [
  { name: "Home", x: 208, y: 476 }, { name: "Bakery", x: 380, y: 310 },
  { name: "Square", x: 510, y: 376 }, { name: "Lake Dock", x: 219, y: 268 },
  { name: "Forest Trail", x: 692, y: 508 },
  { name: "The Enchanted Cauldron", x: 475, y: 160 },
  { name: "Birthday Market", x: 850, y: 445 },
  { name: "Birthday Fair", x: 590, y: 520 },
  { name: "Library", x: 290, y: 150 }, { name: "Flower Shop", x: 610, y: 300 }, { name: "Town Hall", x: 790, y: 210 },
];
const roomFeatures: Record<Room, Place[]> = {
  town: townPlaces,
  prehistoric:[{name:"Return to Town",x:480,y:520},{name:"Fossil Grove",x:220,y:340},{name:"Hatchling Nest",x:740,y:340},{name:"Ancient Volcano",x:480,y:180}],
  astral:[{name:"Return to Academy",x:480,y:520},{name:"Star Fountain",x:220,y:340},{name:"Celestial Shrine",x:480,y:180},{name:"Moon Gate",x:740,y:340}],
  academy:[{name:"Exit",x:480,y:520},{name:"Astral Library",x:200,y:240},{name:"Meditation Circle",x:480,y:390},{name:"Star Observatory",x:760,y:240}],
  farm:[{name:"Return to Town",x:480,y:520},{name:"Garden Plot",x:240,y:320},{name:"Chicken Coop",x:740,y:320},{name:"Produce Stand",x:480,y:180}],
  forgotten:[{name:"Return to Forest",x:480,y:520},{name:"Dusty Album",x:180,y:330},{name:"Broken Clock",x:750,y:350},{name:"Forgotten Spirit",x:480,y:180}],
  mushroom:[{name:"Return to Forest",x:480,y:520},{name:"Mooncap",x:190,y:330},{name:"Sunspore",x:760,y:350},{name:"Fairy Ring",x:480,y:180}],
  mountain:[{name:"Return to Forest",x:480,y:520},{name:"Blue Crystal",x:180,y:340},{name:"Violet Crystal",x:750,y:350},{name:"Mountain Shrine",x:480,y:150}],
  beach:[{name:"Return to Town",x:480,y:520},{name:"Pink Shell",x:180,y:340},{name:"Pearl Shell",x:730,y:300},{name:"Golden Shell",x:820,y:440},{name:"Message Bottle",x:480,y:270}],
  library: [{name:"Exit",x:480,y:520},{name:"Story Archive",x:480,y:240}],
  florist: [{name:"Exit",x:480,y:520},{name:"Flower Counter",x:480,y:240}],
  hall: [{name:"Exit",x:480,y:520},{name:"Celebration Board",x:480,y:240},{name:"Theatre Stage",x:480,y:365},{name:"Costume Chest",x:650,y:440}],
  market: [{name:"Exit",x:480,y:520},{name:"Gift Counter",x:220,y:250},{name:"Flower Counter",x:740,y:250},{name:"Cafe Corner",x:480,y:365},{name:"Clothing Counter",x:780,y:420}],
  magic: [{ name: "Exit", x: 480, y: 520 }, { name: "Cauldron", x: 480, y: 290 }],
  home: [{ name: "Exit", x: 480, y: 520 }, { name: "Bed", x: 285, y: 248 }, { name: "Birthday Album", x: 685, y: 310 }, { name: "Writing Desk", x: 170, y: 405 }, { name: "Wardrobe", x: 130, y: 260 }],
  bakery: [{ name: "Exit", x: 480, y: 520 }, { name: "Bakery Counter", x: 480, y: 260 }, { name: "Recipe Book", x: 710, y: 405 }],
  forest: [{ name: "Return to Town", x: 480, y: 520 }, { name: "Lantern Hollow", x: 673, y: 194 }, {name:"Trail Sign",x:410,y:455},{name:"Old Roots",x:185,y:220},{name:"Mossy Stone",x:470,y:165},{name:"Quiet Clearing",x:800,y:410},{name:"Hidden Grove",x:820,y:100}],
};
const obstaclesByRoom: Record<Room, number[][]> = {
  prehistoric:[[220,250,100,60],[740,250,100,60],[480,110,160,60]],
  astral:[[220,250,100,60],[740,250,100,60],[480,110,160,60]],
  academy:[[200,175,180,65],[760,175,180,65]],
  farm:[[740,210,140,90]],
  forgotten:[[180,150,170,100],[780,150,170,100]],
  mushroom:[[180,140,120,80],[780,140,120,80]],
  mountain:[[180,190,180,100],[780,190,180,100]],
  beach:[[480,100,960,240]],
  library: [[480,170,380,70]],
  florist: [[480,170,300,70]],
  hall: [[480,170,340,70],[480,302,250,65]],
  town: [[208, 419, 100, 72], [380, 253, 112, 72], [510, 326, 38, 25], [219, 216, 105, 60], [475, 105, 110, 68], [850, 390, 100, 70]],
  market: [[220,190,210,65],[740,190,210,65]],
  magic: [[480, 230, 100, 65], [180, 120, 160, 70], [780, 120, 160, 70]],
  home: [[285, 188, 125, 65], [686, 246, 145, 72], [170, 355, 110, 55]],
  bakery: [[480, 196, 345, 55], [712, 339, 97, 85]],
  forest: [[307, 358, 170, 64], [566, 285, 100, 56]],
};

const humans = [
  { name: "Lily", image: "characters/preset-1", x: 350, y: 330 },
  { name: "Oliver", image: "characters/preset-2", x: 570, y: 350 },
  { name: "Luna", image: "characters/preset-3", x: 310, y: 460 },
  { name: "Theo", image: "characters/preset-4", x: 680, y: 440 },
  { name: "Morgana", image: "characters/morgana", x: 180, y: 180 },
  { name: "Agatha", image: "characters/agatha", x: 300, y: 180 },
  { name: "Hazel", image: "characters/hazel", x: 650, y: 180 },
  { name: "Salem", image: "characters/salem", x: 790, y: 180 },
];

const animals = [
  { name: "King Leon", image: "animals/king-leon", x: 480, y: 180 },
  { name: "Mina", image: "animals/mina", x: 230, y: 330 },
  { name: "Bruno", image: "animals/bruno", x: 730, y: 330 },
  { name: "Pipo", image: "animals/pipo", x: 170, y: 460 },
  { name: "Nora", image: "animals/nora", x: 780, y: 180 },
  { name: "Milo", image: "animals/milo", x: 740, y: 460 },
];

const kingdomSpriteData = ["iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEUBAQAsEBDVYyphHxioUR2XLiD70qXmjS7jX1TPODFlEAhdVBr1r5fwnlz85cWgjBO8EcHhAAAAEHRSTlMA+fz8/Pz8/Pz8CPz8/Pz8TUB4UgAAAdpJREFUeNqVkU9IU3EAx7+/33uPrTfGfvPNkplvcy0eCYoVVNSgJt68DDsa0Yi8OoJAKEhvFpWXokvoW0ELxD+kQWrQECHqUmiEh6WvGY3Q0cv9afP962B473P7fuB7+gD/DQEAiK4jrPgRAMDt7Zi3rVQrAQAFgMc+pTwOF9v/NXw+ztKN3fuCKHEVIIF42s9AAahWHYBDtFR/EgQQpbnzOoBnY5XT/DgHCLz1QTD87hcnTgqTNQ4wPVYuNhy4Pi/4ylijAAzG9Bs33yR+qQ1QCQgj3lxTV37UnHllVX9QMaiiIsvWtUzq4TlUgbTxu9Hfu3bnIlGUaJwwerWO9i7XArNfGj1AEIQEn9yy8xHbzodxlM0+4kRndmKzb6R2jz2o1lvfT3Dm7e/LFSUztTF95v7w8+1BPtPcnyitLC9p4bflbt4Lbq65Z2po3bVhaIuX3foACBGS85WO1d4FsXhgYEmTCaRjd1uS3kJH3+CuRg//pGRslz3djH4DdcsRhKsklDtIw62wCl87A2ezXwocPzm6inWzczF6anv60CWTFrfg2GC25Jl5l9JfZynKV0I0skUTOy0xIKsTgEgXPtmgcj60YujgAHjQ5NuB80fi9dpeW/+/QI4O/AVEC63IOaiewAAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEUBAAAsFRPSdChfLBudWR5hVhrYjixhCwmqkBKVYWWKOhzmoVX71pg4HhTXqpczGRN5WyDgAAAAEHRSTlMA+fz8/Pz8Bfz8/Pz8W/yUZkj0EwAAAaVJREFUeNpVkE9IFHEUxz9vZpzZsbb9De7WSmVuZHgz6CKeVjApEKROBRl06hI0otDVCqJDSB6jDnkQYSmQDt2sQQ9Bl51L6CFh6CJmNrP90clypsOssb7Le3z5vsf7fgCAfOOkS2tNmLdVNmlZS4bf8l+QR87lF9vdtDiqARHgHAME8sah+WmvbU4MGY0w4OfxL3vLNdl96dmW+8QAek5J163BIKx6tVGEglZdTEwlir6lEysbGvZkoLedk44w8pPPNXTa+9vj751RLhfH4Ac65oczm9E2cc6Kte6PvzTC5LXrgoLTSdcGAqXUub6c9I78dWUrQqCD6QXHA3J370QIFP4M+OrsesCRVRsMaOhmuvUe8xp2M2B+rXR+YLbJQwAomuVCPQLAAGCsOBMeICilh5UDCNMbC4jjtjC1AHdqX7Acd1dpul/xmxfGHWUMDxUH7ylABz5dWbEsc/2rGcSggdVYy9e14OrzpUrmSO6/edDHxfq7b2Ne9sSFzqf2jFMq31TZp+rw1M7j8NWP+R6yld+9zy6Np+XN2Z2jwX44RJFm4f4BM6uBDg/111sAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEUCAQAqEA/Wax6qTCNiKRuNORrriSZkCwfNdELpmln8zXYxFBD81ogyFQ9RJhNBGg4uWK4+AAAAEHRSTlMA+Pz8/Pz8Cfz9/Lf9Yku0sz8fzgAAAcBJREFUeNpNkUtrE2EYhZ/vnTHTxERnEi+VtjYqgiBeIt0UxEykrnThpkshVNcyxYX/QuI/yNqFRRfdGDQIii6aS5Uq0qYTqbfYphNRqOlcXCSiZ/lwzlmcAwAoy+F/qUNzlmUCoA3A3k4sGfwCkIHFt68EOJb5F8SooP++jzGMGAm5Vgl3Ene09wNHX2VA2LPg/euoEGb9VH0IUtigsFeKoADH6JctbVOyYWe2pMBIxPxLy/valvPi9banUIfHaAda5Cx+m1sI88pYujVm3/O48CmhIFyXfmH3/GI6e7M3Ia2WlUGIrMfTnlbeH61NzQQNNBVPrPowIc3J7yffnvosTpRL1yOTpbNosIU2ffpGt/P1S3z+lRtvSczVVQicMa6Wrz/sAaj06MVKZq1A06RlpZPntPjIuBs70M0crP9gdPJlVdrJqpUNT2z2ZlNyPARJo0RYXd4oFqIuRXS/fdl9nu/17A2CWuQhqJYfeTUdz84+qIIyPkzZ0Zasz+g7T11AyKUaAZ5Z8QdjarebI1H/3bEjOyvu+EdAMMGzGyh4AyAl5GeeWlVyeQB0ttHVs1J4tB14w+vvzltgPHk0eP8P70mjVIqx7P4AAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEUBAQEpExjVmc/77tOkcMmzidZWNk12Sq6WYGWukxJnWiKSWrbdo5JzSFhNLi340Kee/lU7AAAAEHRSTlMA+fz8/Pz8/Pz8/Pz8/Pz8w0MjXQAAAZ5JREFUeNqdjDtoU2EYhp/vPznNxSY5uSiVYBupHRyqpxbBzYDiIuLxMkvGDiqnkwgdWrQYnVIQdFGDm3TQxRsidtHNEicRxWSopVi1f9NWT2qS3yXW3Xd6n5eXB/4/knIAUH/Z6Rary5nRqCHYGiTjJi/0zgdACECyw7WFPZ3Vf447k5FHWzqQ9ODhbS8Gj/Y4TvfhsPagPNPxRUCAbCLtmEZSat9Ll7QAudsRrq028iu7nt0qKhA3ElxW5bjzo1opooDW8xktRbBr4xUUxNwC++IVqeLjoyBa8OsWPuR7fomjgHa/eTuOGd77NVKaUsDFDCkfSEyBryRleewH1j7Fzr0bSypKbemgMe7Q05dnHS3St3TsM21Gid7v/TKgLRI3j4Tt5QNsnHi1aHbPiUTDcKqaHzp0upbM3VtSfWXz+2F/9cP0SHOkkYVQcHWiQDydm6//LA3cHTNqZbPltjgzl19sSsw6qZXg3XjdfPxm4Xpw5f1BUNjw8bjPJtu9aUDY4cGT89jr33bWZ40OsTwLYTx7vQBoBIAUYDQAfwCscYScW69XQAAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEUBAQD74a4tEBDwX2phJBvmqGnlkyybJC33k5eUVyhgWB9uFhLRdCLNN0o3GhZfWwRVz/Z4AAAAEHRSTlMA/Pn8/Pz8/Pz8/AX8/F0Dq12jsgAAAZpJREFUeNq10bFrE2EYgPHne+8uab1o7gIZFAPXqIsOTQ3qotJrqtCKUIvBRVFBXNwcLDgFnVRwcnKq4GYQFSqCSyoOih0iGAdFveCiBdtLNZLjrve5SP+DPuNvfWATy8vuwhMA9R/K8kutABiAXXKdcKKmy2kIJuS/j/6ucKBBdghQ2MvemKebMLhzd7gD2As7j1vORdd13e0TYPJpdDDzjgUrxjppfA2EhKEGQJ1YR2A+qzH+CrSfgafJCjIXQgzJtTpAiDlQlZ4Tav8YWkEB6YK+XFFg+pCCkHO+NddGPp5fX5vbNT2PbMUBxLvnhnEMnvS6q1gYkVGC9M2PGwJtLxnnUGQAmcEtY9sO3Z+Wkizpqbf9M8+1kqM/L12/8jh7Qoz11Jx9gUw9KNZnj3ROf9lf9hriSa7LqWTxL60LVK/ON1ryRxufF8+1Z/yM6rVuNz3k/p7XkzerfrFWPVzY+whDfUgfHmyps8lwGI0sLQeSBqaukL7U7zFaBCiwi6LyUTs7tpoGINCXdEuuYzGZBhvfZB/YZQD+AcCqjtz3iGTDAAAAAElFTkSuQmCC"];
const animalAccessorySprites = ["iVBORw0KGgoAAAANSUhEUgAAABgAAAAYBAMAAAASWSDLAAAAMFBMVEVdFB/qVEacJjNhDhM4AQXhPjvWQjstChIAAFX/AH8AAAAkCRDiQz2tKDbTOTscBg15dKubAAAAEHRSTlP6/PwHCfz9xQMCAPr8/Pz63bzVAQAAAOVJREFUeJyd0LFLAmEYgPHne/mwCK5UCiJMjIiQJm9MGlocnGx2qT2iNQIJmiP6AwTBWj6XoyXUJVorvIZa1LgtIfSuQSQu0bE1erbf+ijDb8K/cJMHYC8KpvqVCLdNNUx85jWzLi8no4v00C4ro3a9QmvxbcTaswC5SDbePiBA0BtzlV4Tf3iG4Dvo1di8UwTMzgC2mi70G5iah3Vrp8BqaMbd7mvaqvST8ihIyTv9OYwm35cQOM/U179XYvYHgpo56jiRh2OVQnPtbE56XC08BQjFmrsM+/cF0MDlXUBY9kH9bcgU2nZIsO8/9MwAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAABgAAAAYBAMAAAASWSDLAAAAMFBMVEVVaTcoLiGEkjv0zpc8SjAoIxRyhjlxhURrekAiFhEoIhiOm1PUq3buv4MAAAAbCQ/x1N79AAAAEHRSTlP8+/z9/Bn8/f1Hhf39/QD5XXvk2wAAAMJJREFUeJyVzz1OQkEYheF3vrkFJBLuUNCQ8NNYUZgQOwsrN+ECsJS4ARMLt2PrKoRQGRKoLDRy7hQCIZo7VngtbDzVe8rHiWrG/0/2U84aBuxCCGP8KUhFdCFnc0zpRK0DEGFt8BUBUtxjUA5yKfSbF7kT7bIP2cIfJcMNbcmy6z8/QG83wAmk86aR3THy8FT0ohOT2eX747z1DEivV4yup11JSNre4uuSZMD+gbOXAyHN71cVYd1bVbhU/JKm+Af7GzYrROoxk5z+AAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAABgAAAAYBAMAAAASWSDLAAAAMFBMVEUAAAAeChb86MP61q/wbonwrI9jHSTYUXJrKCudVmJnZXGWMVX4s0v7xlVvkamfma4ZoCgDAAAAEHRSTlMA+f38/PwQ/Pz8/P39/P3871VQQAAAAOFJREFUeJxtjj1Lw1AUhp8TLyEO0nubph2EfqRzKyVrKbjYXXFwayfBX1FXRze3Dk66ZHMS+g/sWOjHpIuCVEUopmKHNHfy3R7el3MeAEA0gAOAydcsuJe5lc4gEdmt2dnw76MKCIC7FzJdbpuf75MqWdzgrGivJa/l9BvA+Xwnd5c1MbPEzvYX0EtB+nBRiVOvoHTcnntF08MhuuVTfY3eInBkvJrgrY+GjRhU1+/gDa5OS4eoX6k8X2sZ5NUTuDd+GNbDeusBnOT+PTIHfvPlUYPqIoExmoIGMVt1Y1X/yQYLay8PXsOobgAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAABgAAAAXBAMAAADjD5IeAAAAMFBMVEUAAAAjDBLzdIX62bBaZi7yjYyQkDfgWnf85sFSDw9XIir3nU8tExgzGxxVVQB5gzACpeAEAAAAEHRSTlMA9/z8/Pz8/P0E/P1UpAP88T/VKAAAAKZJREFUeJytjzEOwWAYQN/3N1iKX4XYGhHhBgYLI1MTF6i4gNnUxGBlcw1DV7OQ0htoYjXoQkKaGnoE3vLW9+AvVDIpAHEiTEBAnIF/SnPmFQWheJ9OM0EjpeXGSOJukvYLK6VCZjkczv7WVfmbd3z3glHRMCIRK61hB3aLy11Z8/ZiHO4bQeAg1e5TH17i7sqPFCZDDSD2FJB4DUDdBUydhYn+/fELDdYq1THvxi8AAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAABgAAAAXBAMAAADjD5IeAAAAMFBMVEXfWUYdBw6kKjRsGST2mV7HNz3XTTxmEBDNO0D816k0DgAuDRO0Tjz/AAAAAAAlCRApya1eAAAAEHRSTlP8+Pz8/Pz8BPz9BXP8AQD6OAWbMwAAAONJREFUeJx9kLFKw2AAhL8//int9LcqgmDblIDgJEG6iENeQJA+gdjFV3BqBsHZJ9FBX8DJQbHSwVFXHS6/ZoiIGgcjLuJtB9/B3Rnxq4D/zPFcnDzGCRhhFhLvvHFXPoBBStt3r2cRSJ5qoyIdvQlp/jC1KWE8EFIRNbNmxt5YKB9F4U5o+0UiI9PZDeRnbvtkivJ9sOtD6Ak9DRth58XT+lSA3Vpemo5pHa1hBFD0o4Nyco8kKc8irNN36/NL06h+Jtz0HjaTxTqzulJ1z54/LADvbXf6WtbY3e3FpKTG/vrgC8K5UfsyNX3BAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAABgAAAAXBAMAAADjD5IeAAAAMFBMVEUAAAAgCRdlMmLYb6OTSGifU4z2rVFdJS98QXj8zm5XFRgkDBj6qzw6HC6LOVeNXjR9zO7FAAAAEHRSTlMA+fz8/P38/Pz9Dpb8Svz7cNU31gAAANdJREFUeJyFkDFLQlEYhp9zEiIlvOeqEAp5DzS5FAlOIgRCqz+kxamf4RKt5exim4OI4CzoHwiLkAi595PIQtTTYK72Tu+7Pc8L/8QYAL3tdWN3o1lMoywogJOy14NQYkDiZvPoJC5oYJHpQzT10IAZTmITTp/QoFzXLQO+AVBv1/cPPioLtEz19vDKeIBSZ/lKo5a7s69r0elZsl3vfBz4QQG9ovcyOmoxlxJqXBN8h5uzEX0uhvACrLFooucoGhQhPP5T+OlewueWGkgF71+yU81k9z7xC8HEPwKGxe5SAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAABcAAAAYBAMAAADjUntGAAAAMFBMVEUBAAAiCg/3p0pjIR78y13vizrfdDSRJjfgVF1jGhS0LUPNOk6bTitLIxhijaz94K2P5TPWAAAAEHRSTlMA9/z8/Pz8/PwT/Pz8b/z9U4rb6QAAAOJJREFUeJyVkDFLAnEcQN/v30keVN5fjsawI8HpOBuCBiUcg4q+QBDRGkFDi4N+As8P4Cw4GE05KrhX0CLVEA0hGJwOQZz6byhorbc9eNODfyAOAArAXtv+lc/Eo/MtNji+99PXdSjucUg6BHT2XrvrWpfyKK79m1bgNdNuBpGNvdW4H3/s5q/aCt9hnCstbF2OI2UINoNB0UwKKyguuhXzfLIzXQLFQW/5AX9WsztYlHt3o/h2+D54Q5DTzNNRtqqHwbmFSU2ts8VoPwmCHE4AXooNBLQHMB+9IoAGMNGfV3wB3yQ8AvxTbPcAAAAASUVORK5CYII="];
const animalSideQuests = [
{id:"festival-style",title:"Festival Style",description:"Wear a head and neck accessory together.",reward:30},
{id:"collector",title:"Little Collector",description:"Own three paid boutique accessories.",reward:45},
{id:"community",title:"A Kingdom of Friends",description:"Befriend all five animal residents.",reward:50}
];
function animalSideReady(p:Progress,id:string){return id==="festival-style"?!!equippedAnimal(p,false)&&!!equippedAnimal(p,true):id==="collector"?animalBoutique.filter(item=>item.price>0&&(p.animalAccessories??[]).includes(item.id)).length>=3:id==="community"?kingdomQuestSpots.every(spot=>p.friends.includes(spot.owner)):false;}
const animalNeckIds = ["bow","bandana","scarf","medal"];
function equippedAnimal(p:Progress,neck:boolean){const slot=neck?p.animalNeck:p.animalHead;return slot!==undefined?slot:(p.animalAccessory&&animalNeckIds.includes(p.animalAccessory)===neck?p.animalAccessory:null);}
function equipAnimal(p:Progress,id:string){if(id==="medal"&&!p.animalRoyalChest)return p;const neck=animalNeckIds.includes(id);return {...p,[neck?"animalNeck":"animalHead"]:equippedAnimal(p,neck)===id?null:id};}
const animalBoutique = [
{id:"bow",name:"Classic Red Bow",price:0},{id:"bandana",name:"Forest Bandana",price:0},{id:"birthday",name:"Birthday Hat",price:25},{id:"flowers",name:"Flower Crown",price:35},{id:"scarf",name:"Cozy Scarf",price:40},{id:"witch",name:"Witch Hat",price:60},{id:"royal",name:"Royal Crown",price:100}
];
const animalTreasureSprites = ["iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEX+/v76nBQtEw/lXgabNAv85p5YIw2iURNgWR6kpBX9yR7w6s7CPAl5mRL50GF+WENROSJXAAAAEHRSTlMA////////////////////wFCLQwAAAStJREFUeNq1kTFKA0EYhb+ZidksUZJGFEQzbGMXVrawsxDEQ2hg9QSCpRcQGytRrNIELFKIeIA0IhYJIlgFdExhmqATE4mJZtdigzfwb95ffA8e78E/3pWnk0clIhcyQ8cCSCBNpvC6Jbw/QpUa56td03EsIICdjYPvOdxP0QjLSKBywyk8SrhMiOwgpw1Sx/1iFQnMFqQJKEZiNA0SpLQaVLrlZssgwbGpyIefKO8kOebDqlL18Yp/OwmWzu/HqKCcRmiQ0NyLn+o+ehQlhMz5Lgpm7oOJ5TAcrAO4YEASHfftmxrDUZzzNAKk9ltjA4GtsGlSsLwdLq2BjIvXU4YUAPpjt/bSsydJH53a81m3Fr17vdKdRQHiK3PRHi62H5qxRUxK9ojM/034CyRvXpTLeol1AAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEX39/crEBjg2tCeka2zr8ro2beWZ6D2oCRcJRxgL1fEucpoTG11YpTRrKqaVWvabSnul6WfAAAAEHRSTlMA////////////////////wFCLQwAAASlJREFUeNqdkT9Lw2AQh3+XFJIOtvcKtgVFmqAOgiJUd5F8A0FdFF3ETyCOcXWqixBXZwddHe0m+AdEOlVx0KLQvIKQV7R9XdIkHfW233PccTwH/KkIgJEFPAhILHC2Lc69k7NMdpxpr+GkI+LD8G0/3UGLrI93WykQqFXczapMgGk3v9aHwTHwie9P1WPnGUAOgN3kGVoLNpivARPAjyfuxl4vlOooBROAn39rB7XP3g1JIAeY0cEErRTbcHQIGEA3zyju5B24Yf/skeXW/JLrOogPE92XWS3RkwBgAhSpy6krGSoZSyKOrMmhp1AmYoI6xD7s20RFpT7+IODvJaoK5eBIszXXn9jeskYPKeO2JKhUXhVxNKC/Jd5R1ZlvFBiW5sGHEeH/9Qs+6lJePfn33AAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEX9/v0rEBZpLV7XqBr63avSYZywixnypJuKOHFtVx2vTY6Rah2qSHNPKyv0oWX90l4PcuqqAAAAEHRSTlMA////////////////////wFCLQwAAAU5JREFUeNqtkM8rg3Ecx1/Ps00r9DxfZin5sSVJZOvRjg4oaeTHxaJEonZSLsoc/BNOUrtQlst24+hiJaFYIkVsN/bE1IPZ4/A8kzuf4/vz+fR+vd/wh5FUAOQfoW5c/b33SNEbFcAJgKiavGxvU35epJBuGutLd6i2oLQWzy+G4kKULxzhVKbP2Krxl4XSdOa5NFZodwMOAON9rfnJqbvvdcPm8KZePuOE43rZJcBKg7Z7l7XQBNIwymqiQxVBkJFQG2OjbzGjhB4AGbSz5aPt4lTvxwgucMKJ71GeH608rChwDDImtGw0meQ+UGatIkRkL1FMd3bVRlUASZurT6ez/i5t387iuGbh4JbcTCRgcdRGkwM1ft+cz9NjxS/JD2Y3rgBf1RZ6fqc/yOKrrOqndp/e5KAQm1rI8gAkRZLbriYcCd0WAEFeYOr8z3wDV9pgU0quvqYAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEX19fX3mhgvERjgbBVgHh+eLCWWOWezSBb90VTINjH965KoRGzRZkv9xzBeIkLxpF1dA9u9AAAAEHRSTlMA////////////////////wFCLQwAAAXFJREFUeNqdkTFPU1EcxX/vf28kJtTXVwgYSezldWkMDsCGEquJcbRhVBOJA4NfwIHFj2DiLh+gg34CgYkJS6MhhGB5Bo0dbHr7wPQW5T6GNiZuhLP8Tk5yhpMDF5YZUg0pQW9ohihn8l9Q7r0umn+VOOqMdjntFaLQokBWz6Zu7efdzOSjuXUEyifd6o9CmuqjngEFo7ONelaq3/l11l8bt4Isvy0uP2OEiadBHzS80bIh9GFTOEHImQpC/5UF9E00aWwJ2fpTv0/gQVFyrbzzevde17lW/qfG+3abypHaePCROECDSYDbqk2MZAjfjmcX53c+QyN6H15DYNteL8r0tkhc7XwarL3qswNzSDVpgsCY+fshjoI5asznEbxKlqD0EF4yBgpuqMcu9V+mvttd9dsKnMrK8xDJpmuFuyDIk68TL6yuWIly7yyKIA0XWntXEudyh0HmBMSAaQ7OMWg48A2IOgBYAojxyeCMmCaX0DnmcH2lyIExTQAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEX9/f0vEBj3mRjbZhJeHhiYMRv92VizSBD9yzP97pSTPGunRm/5rUrKOSpwMVfJaEo1ZCCqAAAAEHRSTlMA////////////////////wFCLQwAAAZNJREFUeNqVkb1uE0EUhb+ZWUggIvHkRyDLwutEiqjMxgQqilgIQYkEDVVAPAA8AEiUUCDxBvw0NCDZ6RJF9BQW4AKLKJHXQsIOkJ1ZEHghrIdiF3pOc67OLe53dCFXIXeZmRBaZJOX2bG08mP3X6Dhpy6UfoEBBeJqibVn48OaXAkTJIg3PL1DqA5XGtdAwZx34tXRrenowv753W7iQTrRcnVS8SK7BzMj4HozAmRqBcxUFaThArD3Ggkoemp2eYowJ40Dgon5dlmXxQpISOkt9DbP6tb36EnepfrSrp7sYvwRKGCr9u6mJw+eCbcHGXoxGh/7VHz/eXtymCBBByynAae8faVBIR7EJed3+oea6srpViIQNYNYbWIuNQpix0rQ/v27jbjM83tuEiSuGxwgVF/d74o9Z/HA31gfLsUO0Xl8CyS0F72Ho8h8c8UbfobevW1my1P1JHobgkBMH9ftehRXvuzNVR9ZCZeXXGDAqA+LMSiEGjvysW8vdgbF/sBkYCZ/4zw7VoDG2SzQ/F39l/4A8IaRRYWaNXYAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAMFBMVEX+/v4tEBf5oxpeHSKhKCvVNTDhZBiNOFX83GD9xjZwK0SuTRfzq0/V0dPUvZ788JeYg80lAAAAEHRSTlMA////////////////////wFCLQwAAAWRJREFUeNqNUc1KAlEU/u6dKUoYvNfGVkUThJsipNqE0I8KUZv0BaJXqEcI3PQMta1Fi9y3cGhTFEIEpkFBpNJGZ+5k5ZCjt4UzQtCisziLj+/vcIC/hvBgARQA0dOTgJ7izAdYlyyBZEkm7gN0KqyyqO3dBxIgb0MKE3eBB7WgSUZJwGiyeczEPUMzg1ie0g/42DobxFLRVSO9dwIABCDRFdGtJ6qEXQhAAcgW7161y2+zMvwCKEDU+DD3lq/lK6OWCwp4JhOnKZ5poNj3gKIRHrFsW2/4KT2nMr6jZlkRABQACA+V8l/yeNX1ARJykovV5GHb9SUytk/OMNzigYRuWqyqtFRXAFABcGo2e8budoz1m2L0U25UnMhzouD2e0QyDzfGSKiNuuhLpPqdE955+lb4Kc6cOOpI8iQGxR7pmrZwadmufwt4rlSueXYheAPExEmtAxlHwADItNOzf72X49/zA4O/fG5IhAxDAAAAAElFTkSuQmCC"];
const animalTreasures = [
{name:"Amber Paw",x:240,y:360,reward:20,clue:"Search the western path."},
{name:"Silver Feather",x:710,y:330,reward:25,clue:"Explore the eastern path."},
{name:"Starlight Seed",x:450,y:540,reward:30,clue:"Look toward the southern edge."}
];
const kingdomQuestSpots = [
  { name: "Picnic Basket", x: 340, y: 270, owner: "Mina" },
  { name: "Trail Sign", x: 610, y: 245, owner: "Bruno" },
  { name: "Acorn Cache", x: 300, y: 475, owner: "Pipo" },
  { name: "Moonstone", x: 620, y: 145, owner: "Nora" },
  { name: "Invitation Bundle", x: 590, y: 480, owner: "Milo" },
];

const kingdomFavors: Record<string,{title:string;prompt:string;choices:[string,string];answer:number;success:string}> = {
  Mina:{title:"A Picnic to Remember",prompt:"The picnic is ready, but a shy guest has no seat. What should we do?",choices:["Make room and invite them","Keep the best seats for ourselves"],answer:0,success:"Everyone has a place at our picnic!"},
  Bruno:{title:"The Forest Trail",prompt:"A fallen branch blocks the trail. How should we guide visitors?",choices:["Send them through the thorns","Mark a safe detour"],answer:1,success:"The forest trail is safe again!"},
  Pipo:{title:"The Acorn Collection",prompt:"Some acorns belong to another squirrel. Which should we collect?",choices:["Only the unclaimed acorns","Every acorn we can find"],answer:0,success:"Our collection is ready, and nobody lost their food."},
  Nora:{title:"The Way Home",prompt:"The return spell requires a promise. What will you promise?",choices:["Forget the kingdom forever","Remember our friends in both worlds"],answer:1,success:"You have learned the secret of returning home."},
  Milo:{title:"Invitations for Everyone",prompt:"One invitation is missing a name. What should we do?",choices:["Find the missing guest before the party","Throw the invitation away"],answer:0,success:"Every guest has an invitation!"}
};

type NPC = (typeof humans)[number] & { guest?: boolean; personality?: string; relationship?: string };
const regionalResidents:Partial<Record<Room,NPC[]>>={
 beach:[{name:"Marina",image:"characters/marina",x:310,y:390}],
 mountain:[{name:"Atlas",image:"characters/atlas",x:620,y:430}],
 mushroom:[{name:"Faye",image:"characters/faye",x:320,y:240}],
 forgotten:[{name:"Echo",image:"characters/echo",x:620,y:410}],
 farm:[{name:"Clover",image:"characters/clover",x:320,y:430}]
};
const regionalDialogue:Record<string,[string,string]>={
 Marina:["The sea carries forgotten invitations. Look for three shells.","The ocean remembers your decision."],
 Atlas:["Two crystals belong at the shrine. Can you find them?","Your promise will shape the mountain's future."],
 Faye:["Mooncap and Sunspore can awaken the fairy ring.","The ring has opened a new road."],
 Echo:["An album and a clock hold the village's memories.","Thank you for listening to our story."],
 Clover:["Plant seeds or feed the chicken, then sell your produce.","Your harvest helps our village thrive."]
};
type CustomColors = {skin:string;hair:string;eyes:string;clothes:string};
const fringes=["M9 7h14v5h-7V9h-3v4H9z","M9 7h14v3H9z","M9 7h14v5h-4V9h-5v5H9z","M9 7h14v4h-5v3h-4v-3H9z","M9 7h14v6h-3V9h-8v4H9z","M9 7h14v3h-3v4h-3v-3h-8z","M6 5h20v20h-4V10H10v15H6z","M8 4h16v7H8z","M10 1h12v5H10zM8 5h16v6H8z","M5 7h5v17H5zM22 7h5v17h-5zM9 5h14v6H9z","M6 3h5v4H6zM21 3h5v4h-5zM8 5h16v7H8z","M8 3h4v3h4V2h4v4h4v6H8z","M7 5h18v7h-4V9h-8v4H7z","M8 4h16v4h2v7h-4V9H8z","M9 3h14v3h3v7h-5V8H9z","M6 5h20v17h-3V10H9v12H6z","M8 4h16v7h-6V8h-3v4H8z","M9 3h5v2h4V3h5v4h3v6h-4V9H9z","M6 5h20v9h-3V9H9v5H6z","M8 3h16v3h3v8h-4V8H8z","M7 4h18v8h-5V9h-5v5H7z","M5 6h5v20H5zM22 6h5v20h-5zM9 4h14v7H9z","M8 4h16v5h-4v4h-4V9H8z","M10 1h12v4H10zM7 5h18v7H7z","M6 3h6v5H6zM20 3h6v5h-6zM8 6h16v6H8z","M7 4h18v6h-3v5h-3V9H7z","M8 3h16v8h-4V8h-8v5H8z","M5 5h5v18H5zM9 4h15v7H9zM23 8h4v14h-4z","M7 5h18v5h-6v4h-3v-4H7z","M8 2h5v4h4V2h5v4h4v7h-4V9H8z"];
const outfits=["M11 25h10v11H11zM8 26h3v5H8zM21 26h3v5h-3z","M11 25h10v5h3v6H8v-6h3z","M11 25h10v8H11zM10 33h5v4h-5zM17 33h5v4h-5z","M10 25h12v11H10zM7 26h3v8H7zM22 26h3v8h-3z","M11 25h10v11H11zM8 25h3v9H8zM21 25h3v9h-3z","M10 25h12v6H10zM9 31h6v5H9zM17 31h6v5h-6z","M12 25h8v5h3v7H9v-7h3z","M10 25h12v12H10zM7 26h3v7H7zM22 26h3v7h-3z","M11 25h10v12H11zM8 27h3v4H8zM21 27h3v4h-3z","M10 25h12v9H10zM12 34h3v3h-3zM17 34h3v3h-3z","M9 25h14v6H9zM11 31h10v6H11z","M11 25h10v5h2v7H9v-7h2z","M10 25h12v12H10zM6 26h4v4H6zM22 26h4v4h-4z","M11 25h10v7H11zM8 32h16v5H8z","M10 25h12v11H10zM8 25h2v10H8zM22 25h2v10h-2z","M10 25h12v8H10zM8 26h2v6H8zM22 26h2v6h-2zM9 33h14v4H9z","M11 25h10v12H11zM7 26h4v5H7zM21 26h4v5h-4z","M12 25h8v6h2v3h2v3H8v-3h2v-3h2z","M10 25h12v12H10zM8 26h2v10H8zM22 26h2v10h-2z","M9 25h14v9H9zM11 34h4v3h-4zM17 34h4v3h-4z","M10 25h12v9H10zM8 26h2v5H8zM22 26h2v5h-2zM9 34h14v3H9z","M11 25h10v12H11zM7 26h4v9H7zM21 26h4v9h-4z","M12 25h8v5h2v3h2v4H8v-4h2v-3h2z","M9 25h14v7H9zM11 32h4v5h-4zM17 32h4v5h-4z","M10 25h12v12H10zM6 26h4v6H6zM22 26h4v6h-4z"];
const outfitDetails=["M15 27h2v2h-2z","M10 33h12v1H10z","M11 30h10v1H11z","M15 25h2v11h-2z","M11 28h3v3h-3zM18 28h3v3h-3z","M10 26h12v1H10z","M12 29h8v1h-8z","M15 26h2v10h-2z","M12 25h2v6h-2zM18 25h2v6h-2z","M15 25h2v5h-2z","M10 29h12v1H10z","M13 26h6v1h-6z","M10 26h12v2H10z","M11 32h10v1H11z","M11 28h10v2H11z","M10 29h12v1H10zM10 34h12v1H10z","M12 26h8v2h-8zM15 29h2v5h-2z","M12 28h8v1h-8zM10 34h12v1H10z","M12 25h2v10h-2zM18 25h2v10h-2z","M11 27h3v3h-3zM18 27h3v3h-3z","M10 27h12v2H10zM15 30h2v4h-2z","M12 26h2v10h-2zM18 26h2v10h-2z","M12 29h8v2h-8zM10 35h12v1H10z","M10 27h12v1H10zM11 29h3v2h-3z","M15 25h2v11h-2zM10 29h3v2h-3z"];
const avatarAccessories=["","M7 4h18v3H7zM10 0h12v4H10z","M10 15h5v4h-5zM17 15h5v4h-5zM15 16h2v1h-2z","M8 2h3v3h3V1h4v4h3V2h3v6H8z","M19 4h5v5h-5zM25 4h4v5h-4zM24 5h1v3h-1z","M7 3h18v4H7z","M9 23h14v3H9zM20 26h3v7h-3z","M5 12h3v8H5zM24 12h3v8h-3zM8 3h16v2H8z","M7 5h18v3H7zM10 1h12v4H10zM22 8h6v2h-6z","M14 24h4v3h-4zM11 23h3v5h-3zM18 23h3v5h-3z","M23 8h3v3h-3zM22 7h5v1h-5zM22 11h5v1h-5z","M6 7h3v3H6zM23 7h3v3h-3zM7 5h18v2H7z","M10 15h5v3h-5zM17 15h5v3h-5zM15 15h2v1h-2z","M9 23h14v2H9zM15 25h2v3h-2z","M21 5h2v5h-2zM19 7h6v1h-6z","M7 3h18v3H7zM11 1h10v2H11zM5 6h22v1H5z"];
const accessoryColors=["#d9ad83","#302639","#302639","#e8bc65","#d99da5","#a58bc2","#b97979","#658cb8","#779b83","#d99da5","#e8bc65","#e8bc65","#658cb8","#d9ad83","#d99da5","#779b83"];
function customAvatarUrl(c:CustomColors,style=0,outfit=0,accessory=0){
  return "data:image/svg+xml;base64,"+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="160" viewBox="0 0 32 40" shape-rendering="crispEdges">
<path fill="#302639" d="M11 2h10v1h4v3h2v5h1v8h-2v4h-4v2h3v2h2v7h-2v3h-3v3h-6v-3h-1v3H9v-3H6v-3H5v-7h2v-2h3v-2H6v-4H4v-8h1V6h2V3h4z"/>
<path fill="#302639" stroke="#302639" stroke-width="1" d="${[6,9,15,21,27].includes(style)?"M5 8h5v19H5zM22 8h5v19h-5z":[8,23].includes(style)?"M11 0h10v5H11z":[10,24].includes(style)?"M5 2h7v6H5zM20 2h7v6h-7z":""}"/>
<path fill="${c.hair}" d="${[6,9,15,21,27].includes(style)?"M5 8h5v19H5zM22 8h5v19h-5z":[8,23].includes(style)?"M11 0h10v5H11z":[10,24].includes(style)?"M5 2h7v6H5zM20 2h7v6h-7z":""}"/>
<path fill="${c.hair}" d="${style===7||style===8||style===11?"M9 4h14v3h2v5H7V7h2z":"M9 4h14v3h2v14h-3V11H10v10H7V7h2z"}"/>
<path fill="${c.skin}" d="M10 10h12v2h2v5h1v3h-3v2h-3v2h-1v3h-4v-3h-1v-2h-3v-2H7v-3h1v-5h2zM7 28h4v6H8v-1H7zM21 28h4v5h-1v1h-3z"/>
<path fill="${c.hair}" d="${fringes[style]??fringes[0]}"/>
<path fill="#ffffff" opacity="0.22" d="${[6,9,15,21,27].includes(style)?"M6 12h2v9H6zM24 12h2v9h-2z":[8,23].includes(style)?"M12 2h8v1h-8z":[10,24].includes(style)?"M7 4h3v1H7zM22 4h3v1h-3z":"M10 8h3v1h-3zM19 7h3v1h-3z"}"/>
<path fill="${c.eyes}" d="M11 14h3v1h1v3h-4zM18 14h3v4h-4v-3h1z"/>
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
<path fill="${c.clothes}" d="${outfits[outfit]??outfits[0]}"/>
<path fill="#f5d5a3" d="${outfitDetails[outfit]??outfitDetails[0]}"/>
<path fill="#fff4df" opacity="0.65" d="${[6,11,17,22].includes(outfit)?"M12 32h1v3h-1zM19 32h1v3h-1zM10 35h12v1H10z":[3,7,14,18,21,24].includes(outfit)?"M12 27h1v7h-1zM19 27h1v7h-1zM15 30h2v1h-2zM15 33h2v1h-2z":"M12 29h2v1h-2zM18 29h2v1h-2zM12 34h2v1h-2zM18 34h2v1h-2z"}"/>
<path fill="#302639" opacity="0.18" d="M11 32h10v2H11zM11 34h2v2h-2zM19 34h2v2h-2z"/>
<path fill="#ffffff" opacity="0.18" d="M12 26h3v1h-3zM12 27h1v3h-1z"/>
<path fill="#ffffff" opacity="0.18" d="M10 28h1v3h-1zM21 28h1v2h-1z"/><path fill="#302639" opacity="0.18" d="M10 31h1v2h-1zM21 31h1v2h-1z"/>
<path fill="#302639" d="M11 36h4v3h-4zM17 36h4v3h-4z"/>
<path fill="#786176" d="M11 36h3v1h-3zM17 36h3v1h-3z"/>
<path fill="#d9ad83" d="M12 37h1v1h-1zM18 37h1v1h-1z"/>
<path fill="#ffffff" opacity="0.22" d="M11 38h3v1h-3zM17 38h3v1h-3z"/>
<path fill="${accessoryColors[accessory]}" d="${avatarAccessories[accessory]??""}"/>
</svg>`);
}
function birthdayDays(birthday:string,today:Date):number|null {
  const match=/^\d{4}-(\d{2})-(\d{2})$/.exec(birthday);
  if(!match)return null;
  const month=Number(match[1]),day=Number(match[2]);
  const valid=new Date(Date.UTC(2000,month-1,day));
  if(valid.getUTCMonth()!==month-1||valid.getUTCDate()!==day)return null;
  const now=Date.UTC(today.getFullYear(),today.getMonth(),today.getDate());
  let year=today.getFullYear();
  let target=Date.UTC(year,month-1,day);
  while(target<now||new Date(target).getUTCMonth()!==month-1){year++;target=Date.UTC(year,month-1,day);}
  return Math.round((target-now)/86400000);
}
type Party = { illustratedSprite?:string; accessory?:number; outfit?:number; hairStyle?:number; customColors?: CustomColors; avatarTone: string; avatar: string; gameId?: string; name: string; birthday: string; guests: NPC[]; guestNames: string[] };

function readParty(): Party | null {
  if (new URLSearchParams(window.location.search).get("mode") !== "party") return null;

  const profile = JSON.parse(localStorage.getItem("birthdayWorldProfile") ?? "null");
  if (typeof profile?.name !== "string" || typeof profile?.birthday !== "string") return null;

  const gameId = typeof profile.gameId === "string" ? profile.gameId : undefined;
  const guestsKey = gameId ? `birthdayWorldGuests:${gameId}` : "birthdayWorldGuests";
  const savedGuests = JSON.parse(localStorage.getItem(guestsKey) ?? "[]");
  const limit = Number.isInteger(profile.guests) ? Math.max(0, Math.min(20, profile.guests)) : 0;
  const selectedGuests = Array.isArray(savedGuests) ? savedGuests.slice(0, limit) : [];
  const guests: NPC[] = selectedGuests.flatMap((guest, index) => {
        if (typeof guest?.name !== "string" || !guest.name.trim()) return [];
        const preset = typeof guest.presetId === "string" && /^preset-([1-9]|[1-5][0-9]|60)$/.test(guest.presetId)
          ? guest.presetId
          : undefined;
        if (humans.some((resident) => resident.image === `characters/${preset}` && resident.name === guest.name)) return [];
        return [{ name: guest.name, image: `characters/${preset ?? "preset-5"}`, x: [270,310,450,570,640,720,810,880,150,260,330,460,550,650,740,850,170,300,580,900][index%20], y: [365,410,390,430,375,465,360,475,340,510,240,510,470,255,540,300,460,550,550,530][index%20], guest: true, personality: typeof guest.personality === "string" ? guest.personality : "Happy", relationship: typeof guest.relationship === "string" ? guest.relationship : "Friend" }];
      });
  const guestNames = selectedGuests.flatMap((guest) => typeof guest?.name === "string" && guest.name.trim() ? [guest.name] : []);

  const defaults:CustomColors={skin:"#e8b894",hair:"#56372a",eyes:"#654321",clothes:"#779b83"};
  const customColors=profile.appearanceMode==="custom"?Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,typeof profile.customColors?.[k]==="string"&&/^#[0-9a-f]{6}$/i.test(profile.customColors[k])?profile.customColors[k]:v])) as CustomColors:undefined;
  return { gameId, accessory:Number.isInteger(profile.accessory)&&profile.accessory>=0&&profile.accessory<16?profile.accessory:0, outfit:Number.isInteger(profile.outfit)&&profile.outfit>=0&&profile.outfit<25?profile.outfit:0, hairStyle:Number.isInteger(profile.hairStyle)&&profile.hairStyle>=0&&profile.hairStyle<30?profile.hairStyle:0, customColors, avatarTone: ["ffffff","ffe4d2","dceaff","ffe6f4","e3ffdc"].includes(profile.avatarTone) ? profile.avatarTone : "ffffff", avatar: typeof profile.avatar === 'string' && /^preset-([1-9]|[1-5][0-9]|60)$/.test(profile.avatar) ? profile.avatar : 'preset-1', name: profile.name, birthday: profile.birthday, guests, guestNames };
}

const witches = ["Agatha", "Hazel", "Morgana", "Salem"];

const potions = [
  {
    seller: "Agatha",
    name: "Animal Potion",
    image: "animal-potion",
    price: 400,
    secret: false,
    description: "Discover your inner animal.",
  },
  {
    seller: "Agatha",
    name: "Jurassic Potion",
    image: "jurassic-potion",
    price: 600,
    secret: false,
    description: "A prehistoric surprise.",
  },
  {
    seller: "Agatha",
    name: "Reversal Potion",
    image: "reversal-potion",
    price: 100,
    secret: false,
    description: "Return to your human form.",
  },
  {
    seller: "Hazel",
    name: "Cupid's Perfume",
    image: "cupids-perfume",
    price: 200,
    secret: false,
    description: "Unlock romantic adventures.",
  },
  {
    seller: "Hazel",
    name: "Anime Elixir",
    image: "anime-elixir",
    price: 500,
    secret: false,
    description: "Enter a world of anime adventures.",
  },
  {
    seller: "Hazel",
    name: "Drama Potion",
    image: "drama-potion",
    price: 350,
    secret: false,
    description: "Your life becomes a telenovela.",
  },
  {
    seller: "Morgana",
    name: "Mystery Potion",
    image: "mystery-potion",
    price: 300,
    secret: false,
    description: "An unpredictable adventure.",
  },
  {
    seller: "Morgana",
    name: "Forbidden Potion",
    image: "forbidden-potion",
    price: 800,
    secret: true,
    description: "Some secrets should remain hidden.",
  },
  {
    seller: "Salem",
    name: "Dimension Key",
    image: "dimension-key",
    price: 750,
    secret: true,
    description: "Open a door to another world.",
  },
  {
    seller: "Salem",
    name: "Secret Spellbook",
    image: "secret-spellbook",
    price: 1000,
    secret: true,
    description: "Ancient magical knowledge.",
  },
];

type Potion = (typeof potions)[number];

const endings = [
  {
    id: "a-human-again",
    name: "A Human Again",
    description:
      "You returned to your human form and celebrated your birthday in town.",
  },
  {
    id: "my-little-animal-life",
    name: "My Little Animal Life",
    description:
      "You chose to remain a cat and celebrate with your new animal friends.",
  },
  {
    id: "king-of-the-animals",
    name: "King of the Animals",
    description:
      "You earned the trust of the animals and became their new ruler.",
  },
];

const townStories = [
  {
    host: "Lily", title: "The Birthday Table",
    opening: "The wind blew the party invitations into the square. How should we get everyone together?",
    endings: [
      { id: "cake-for-everyone", choice: "Set a table in the square", name: "Cake for Everyone", description: "You carried the cake out to the square. Neighbors arrived with mismatched chairs until everyone had a seat." },
      { id: "little-lanterns", choice: "Hang lanterns by the lake", name: "Little Lanterns", description: "The guests followed your lanterns down the path. You made your wish while their reflections rocked on the water." },
      { id: "quiet-birthday", choice: "Take the cake to the hilltop", name: "A Quiet Birthday", description: "Lily packed two forks and a blanket. As the lights came on below, you decided a quiet birthday suited you just fine." },
    ],
  },
  {
    host: "Luna", title: "The Missing Invitations",
    opening: "Nobody has mentioned your birthday all day. At dusk, Luna slips you a key and tells you to follow the sound of bells.",
    endings: [
      { id: "under-the-clock", choice: "Follow the bells to the clock tower", name: "Under the Clock", description: "The clock struck eight and everyone stepped out of hiding. They had spent all afternoon trying to light the candles without ringing the bells." },
      { id: "secret-picnic", choice: "Look for Luna by the lake", name: "The Secret Picnic", description: "Luna nearly gave away the surprise when she dropped the cutlery. You helped set the picnic out before the rest of the guests arrived." },
      { id: "backwards-surprise", choice: "Leave a thank-you note before going in", name: "Surprise in Reverse", description: "Your friends found the note under the door. By the time you walked inside, they were all laughing at being the ones surprised." },
    ],
  },
  {
    host: "Hazel", title: "La Última Vela",
    opening: "Hazel raises the curtain on the town’s telenovela. Someone has stolen the final candle, and the next scene is yours to improvise.",
    endings: [
      { id: "the-lost-twin", choice: "Accuse your long-lost twin", name: "El Gemelo Perdido", description: "Your twin confessed to hiding the candle so you could make the birthday wish together. The crowd demanded a second season." },
      { id: "the-confession", choice: "Read the unsigned letter aloud", name: "La Confesión", description: "The letter revealed that the baker had packed the candle with a wedding cake by mistake. The wedding guests came over to return it." },
      { id: "the-secret-director", choice: "Question the mysterious stage director", name: "The Secret Director", description: "Hazel revealed that the missing candle was part of her elaborate surprise. You took the director's chair and turned the scandal into a birthday comedy." },
      { id: "the-second-chance", choice: "Bring the cast together and forgive the misunderstanding", name: "A Second Chance", description: "The cast put aside their rivalries and shared the final candle. The audience applauded a birthday story about friendship and forgiveness." },
      { id: "the-grand-finale", choice: "End the show with a dance", name: "El Gran Final", description: "The actors forgot the candle and followed your lead. By the final bow, half the audience was up on stage." },
    ],
  },
  {
    host: "Theo", title: "The Jurassic Parade",
    opening: "Theo has found a herd of tiny dinosaurs. They will follow whoever brings snacks, and the town has run out of napkins.",
    endings: [
      { id: "dinosaur-mayor", choice: "Lead the herd through the square", name: "Mayor of the Dinosaurs", description: "You rode a triceratops to town hall and declared the first annual dinosaur parade. The herd voted to make it a weekly event." },
      { id: "hundred-burgers", choice: "Order a hundred burgers", name: "One Hundred Burgers", description: "The dinosaurs ate ninety-nine burgers and politely left you the last one. The baker asked for a week to recover." },
      { id: "dino-sanctuary", choice: "Build a home for the herd", name: "A Place for the Herd", description: "You turned an empty orchard into a dinosaur sanctuary. Theo opened the gate on your birthday and let you name the first hatchling." },
    ],
  },
];

const secretFinales = [
 {id:"clock-of-memories",name:"Clock of Memories",description:"You and Oliver restored the forgotten invitation to the town archive. Every birthday became part of its history.",host:"Oliver",choice:"Preserve the invitation in the town archive"},
 {id:"nobody-forgotten",name:"Nobody Forgotten",description:"You and Luna delivered the forgotten invitations. The lakeside celebration welcomed everyone who had been left out.",host:"Luna",choice:"Invite the forgotten guests"},
 {id:"gentle-giants",name:"Gentle Giants",description:"You and Theo protected the mysterious creatures' trail. The town learned to celebrate alongside its prehistoric neighbors.",host:"Theo",choice:"Protect the creatures and their trail"}
];
const regionalFinales = [
{id:"ocean-promise",name:"The Ocean's Promise",description:"You returned the lost invitation and the village celebrated beside the sea."},
{id:"mountain-guardian",name:"Guardian of the Mountain",description:"You pledged to protect the crystals and became the mountain's guardian."},
{id:"fairy-queen",name:"The Fairy Queen",description:"Your kindness restored the fairy ring and the forest crowned you its honorary ruler."},
{id:"forgotten-birthday",name:"The Forgotten Birthday",description:"You preserved the spirit's memories and the village celebrated again."},
{id:"peaceful-farmer",name:"A Peaceful Farmer's Life",description:"Your harvests helped feed the village. You found happiness in a quiet life on the farm."}
];
const marriageEnding = {id:"happily-ever-after",name:"Happily Ever After",description:"Your birthday became the beginning of a new chapter filled with love and shared memories."};
const dramaFinales = [{id:"beloved-star",name:"The Beloved Star",description:"The town trusted your kindness and invited you to direct its next birthday production."},{id:"scandalous-star",name:"The Scandalous Star",description:"Your dramatic reputation inspired a comedy starring you. Even the critics laughed at the final curtain."}];
const theatreEnding = {id:"birthday-superstar",name:"The Birthday Superstar",description:"From your first rehearsal to your final bow, you brought laughter, mystery and music to Birthday Town. The whole theatre celebrates your unforgettable birthday."};
const animeFinales = [{id:"star-protector",name:"The Star Protector",description:"You restore the stars and vow to protect both kingdoms."},{id:"eclipse-ruler",name:"The Eclipse Queen / King",description:"You accept the crown and rule the Astral Kingdom with wisdom."},{id:"last-wish",name:"The Last Wish",description:"You dedicate the last spark of the eclipse to a wish for everyone you love."},{id:"ordinary-birthday",name:"The Ordinary Birthday",description:"You choose the warmth of an ordinary birthday over the glory of a magical throne."},{id:"eternal-eclipse",name:"The Eternal Eclipse",description:"With every element mastered, you unite light and shadow and become the keeper of the eternal stars."}];
const prehistoricShop = [{id:"fern-crown",name:"Fern Crown",category:"Accessory",price:0},{id:"flower-crown",name:"Flower Crown",category:"Accessory",price:45},{id:"party-hat",name:"Birthday Hat",category:"Accessory",price:60},{id:"explorer-hat",name:"Explorer Hat",category:"Accessory",price:90},{id:"leaf-cape",name:"Leaf Cape",category:"Costume",price:75},{id:"star-cape",name:"Star Cape",category:"Costume",price:120},{id:"fern-ball",name:"Fern Ball",category:"Toy",price:0},{id:"stone-puzzle",name:"Stone Puzzle",category:"Toy",price:50},{id:"wooden-dino",name:"Wooden Dinosaur",category:"Toy",price:65},{id:"flower-pot",name:"Flower Pot",category:"Decoration",price:0},{id:"fossil-lamp",name:"Fossil Lamp",category:"Decoration",price:85},{id:"birthday-banner",name:"Birthday Banner",category:"Decoration",price:100}];
const sanctuaryUpgrades = [{id:"nest",name:"Cozy Nests",price:0},{id:"ferns",name:"Fern Garden",price:50},{id:"pond",name:"Bathing Pond",price:80},{id:"play",name:"Playground",price:100},{id:"shelter",name:"Shaded Shelter",price:120},{id:"flowers",name:"Birthday Flower Garden",price:75}];
const dinosaurQuests = [
{id:"rex",name:"A Brave Heart",target:"Ancient Volcano",item:"Glowing Stone",reward:80},
{id:"trixie",name:"A Cozy Nest",target:"Fossil Grove",item:"Soft Ferns",reward:60},
{id:"dash",name:"The Lost Racing Flag",target:"Hatchling Nest",item:"Racing Flag",reward:70},
{id:"bloom",name:"The Tallest Tree",target:"Fossil Grove",item:"Golden Leaf",reward:65},
{id:"spike",name:"A Shiny Surprise",target:"Hatchling Nest",item:"Rainbow Pebble",reward:75},
{id:"pebble",name:"Guardian of the Valley",target:"Fossil Grove",item:"Ancient Shield",reward:100}
];
const dinosaurResidents = [
{id:"rex",name:"Rex",species:"T-Rex",place:"Fossil Grove",personality:"Brave",dialogue:"Even the biggest dinosaur can be afraid of the dark."},
{id:"trixie",name:"Trixie",species:"Triceratops",place:"Hatchling Nest",personality:"Caring",dialogue:"Every little egg deserves a safe and cozy home."},
{id:"dash",name:"Dash",species:"Velociraptor",place:"Fossil Grove",personality:"Playful",dialogue:"Race you to the next fern!"},
{id:"bloom",name:"Bloom",species:"Brachiosaurus",place:"Hatchling Nest",personality:"Gentle",dialogue:"The sweetest leaves grow high above the valley."},
{id:"spike",name:"Spike",species:"Stegosaurus",place:"Ancient Volcano",personality:"Shy",dialogue:"I collect shiny stones. Would you like to see one?"},
{id:"pebble",name:"Pebble",species:"Ankylosaurus",place:"Ancient Volcano",personality:"Loyal",dialogue:"My shell is tough, but my heart is soft."}
];
const valleySpecies = [{id:"trex",name:"T-Rex",trait:"Strength"},{id:"triceratops",name:"Triceratops",trait:"Defense"},{id:"velociraptor",name:"Velociraptor",trait:"Speed"},{id:"brachiosaurus",name:"Brachiosaurus",trait:"Exploration"},{id:"stegosaurus",name:"Stegosaurus",trait:"Stamina"},{id:"ankylosaurus",name:"Ankylosaurus",trait:"Protection"}] as const;
const dinosaurFinales = [
{id:"valley-guardian",name:"Guardian of Dinosaur Valley",description:"You brought the lost hatchling home and became a trusted friend of the valley."},
{id:"prehistoric-family",name:"A Prehistoric Family",description:"Six beloved hatchlings grew up beside you, making every birthday a family celebration."},
{id:"sanctuary-dream",name:"The Sanctuary of Dreams",description:"Your sanctuary became a peaceful home filled with flowers, games and happy dinosaurs."},
{id:"dinosaur-best-friends",name:"Friends Across Time",description:"Six prehistoric friends gathered to celebrate the birthday that brought you together."},
{id:"ancient-birthday-star",name:"The Ancient Birthday Star",description:"Every friendship, rescue and act of care awakened a forgotten birthday star above the valley."}
];
const allEndings = [...dinosaurFinales,...animeFinales, theatreEnding, ...dramaFinales, marriageEnding, ...endings, ...townStories.flatMap((story) => story.endings), ...secretFinales,...regionalFinales];

type Ending = (typeof allEndings)[number];
type TownStory = (typeof townStories)[number];

const storyTasks: Record<string, [contact: string, action: string, result: string]> = {
  "the-secret-director": ["Oliver", "Ask about the director's missing rehearsal notes", "Oliver reveals a note signed by Hazel: the missing candle was planned as a surprise."],
  "the-second-chance": ["Luna", "Ask what happened between the actors", "Luna explains that the cast misunderstood a rehearsal instruction. You can help them reconcile."],
  "cake-for-everyone": [
    "Oliver",
    "Ask Oliver to bring the neighbors and their chairs",
    "Oliver borrows chairs from the shops and promises to meet you in the square."
  ],
  "little-lanterns": [
    "Theo",
    "Collect the lakeside lanterns with Theo",
    "Theo untangles the lanterns and helps you test them along the shore."
  ],
  "quiet-birthday": [
    "Luna",
    "Ask Luna about a quiet place to celebrate",
    "Luna shows you the hilltop trail and leaves a blanket beside the old oak."
  ],
  "under-the-clock": [
    "Theo",
    "Follow the bells with Theo",
    "Theo opens the clock tower gate. You can hear someone trying to keep a roomful of guests quiet."
  ],
  "secret-picnic": [
    "Lily",
    "Help Lily carry the picnic basket to the lake",
    "Lily admits that Luna planned a surprise and asks you to help set the table."
  ],
  "backwards-surprise": [
    "Oliver",
    "Ask Oliver to slip your note under the door",
    "Oliver delivers the note without saying who sent it. You hear laughter inside."
  ],
  "the-lost-twin": [
    "Morgana",
    "Ask Morgana in private who wrote the letter",
    "Morgana recognizes the handwriting. Your long-lost twin has been rehearsing under another name."
  ],
  "the-confession": [
    "Oliver",
    "Ask Oliver to verify the unsigned letter",
    "Oliver finds the matching bakery receipt. You now have evidence to share in public."
  ],
  "the-grand-finale": [
    "Lily",
    "Rehearse a dance with Lily and the cast",
    "Lily teaches the cast a simple step. They agree to follow your lead when the music starts."
  ],
  "dinosaur-mayor": [
    "Agatha",
    "Learn how to calm and guide the herd",
    "Agatha gives you a basket of apples and shows you how to lead the dinosaurs through the square."
  ],
  "hundred-burgers": [
    "Lily",
    "Place an order for a hundred burgers",
    "Lily calls in every cook in town. The first tray is ready, and the herd is lining up."
  ],
  "dino-sanctuary": [
    "Luna",
    "Survey a safe home for the dinosaurs with Luna",
    "Luna finds fresh water and shade in the old orchard. The herd can stay there safely."
  ]
};

const discoveryRegions = [{id:"town",name:"Birthday Town"},{id:"forest",name:"Lantern Woods"},{id:"mountain",name:"Crystal Mountain"},{id:"beach",name:"Secret Beach"},{id:"farm",name:"Birthday Farm"},{id:"mushroom",name:"Mushroom Forest"},{id:"forgotten",name:"Lost Village"},{id:"animal",name:"Animal Kingdom"},{id:"academy",name:"Astral Academy"},{id:"astral",name:"Astral Kingdom"},{id:"prehistoric",name:"Dinosaur Valley"}];

const explorerMilestones = [{count:3,title:"Little Wanderer",reward:30},{count:6,title:"Trail Seeker",reward:60},{count:9,title:"World Explorer",reward:90},{count:11,title:"Birthday World Voyager",reward:120}];

function lifetimeRegions(p: Pick<Progress,"passportRegions"|"discoveredRegions">): string[] {
  const visited=new Set([...(p.passportRegions??[]),...(p.discoveredRegions??[])]);
  return discoveryRegions.filter(r=>visited.has(r.id)).map(r=>r.id);
}
function claimExplorer(p: Progress,count:number): Progress {
  const milestone=explorerMilestones.find(m=>m.count===count);
  if(!milestone||(p.explorerClaims??[]).includes(count)||lifetimeRegions(p).length<count)return p;
  return {...p,coins:p.coins+milestone.reward,explorerClaims:[...(p.explorerClaims??[]),count]};
}
type Progress = {
  discoveredRegions?: string[];
  passportRegions?: string[];
  explorerClaims?: number[];
  seasonalClaims?: string[];
  archiveRead?: boolean;
  beachShells?: string[];
  farmPlantedAt?: number;
  farmProduce?: number;
  farmSold?: number;
  farmFedAt?: number;
  forgottenClues?: string[];
  forgottenChoice?: "remember"|"release";
  mushroomFinds?: string[];
  mushroomChoice?: "restore"|"study";
  mountainCrystals?: string[];
  mountainVow?: "protect"|"explore";
  beachWish?: "return"|"keep";
  forestWish?: "share" | "keep";
  coins: number;
  inventory: string[];
  giftReceived: boolean;
  shopUnlocked: boolean;
  secretUnlocked: boolean;
  mission: string;
  form: "human" | "cat";
  world: "town" | "animal";
  friends: string[];
  kingdomFavorStarted?: string[];
  kingdomBonusClaimed?: string[];
  animalAccessories?: string[];
  animalAccessory?: string;
  animalHead?: string | null;
  animalSideCompleted?: string[];
  animalTreasures?: string[];
  animalRoyalChest?: boolean;
  animalRoyalFestival?: boolean;
  animalRoyalFestivalMemory?: boolean;
  animalNeck?: string | null;
  kingdomFavorCollected?: string[];
  completedEndings: string[];
  magicMana?: number;
  magicTransformation?: string;
  dinosaurForm?: boolean;
  dinosaurSpecies?: string;
  valleyFriendship?: Record<string,number>;
  dinosaurQuests?: Record<string,"started"|"found"|"complete">;
  dinosaurSanctuary?: string[];
  dinosaurShopOwned?: string[];
  dinosaurAccessory?: string;
  dinosaurMount?: string;
  volcanoRescue?: "started"|"supplies"|"rescued";
  dinosaurEggs?: Record<string,{startedAt:number;name?:string;hatched?:boolean;bond?:number;careDay?:string;careActions?:string[]}>;
  eclipseBattle?: {hp:number;enemy:number};
  magicCompanion?: string;
  magicBattle?: {hp:number;enemy:number;guardian?:string};
  magicElement?: string;
  dramaReputation?: number;
  storyDecisions?: Record<string, { endingId: string; prepared: boolean }>;
  birthdayClaimedYear?: number;
  birthdayPreparations?: Record<string,string[]>;
  birthdayKeepsakes?: Record<string,string[]>;
  birthdaySurpriseYears?: number[];
  lantern?: "found" | "lit";
  cafeShiftDone?: boolean;
  energy?: number;
  wardrobe?: string[];
  purchasedOutfits?: string[];
  equippedOutfit?: string;
  accessory?: string;
  relationships?: Record<string, number>;
  greeted?: string[];
  friendshipMemories?: string[];
  bakingRewarded?: boolean;
  caughtFish?: string[];
  discoveredBrews?: string[];
  forestTreasures?: string[];
  forestChestOpened?: boolean;
  moonlitMemories?: string[];
  partnerDateLocations?: Record<string,string>;
  relationshipAnniversaries?: Record<string,string>;
  adultMarriageConfirmed?: Record<string,boolean>;
  weddingPlans?: Record<string,{theme:string;guests:string}>;
  romanceInterests?: Record<string,"interested"|"together">;
  partyDecor?: Record<string,string>;
  partyDecorRewarded?: boolean;
  dinosaurFriends?: string[];
  fairWins?: string[];
  personalQuests?: Record<string, "started"|"found"|"complete">;
};

const initialProgress: Progress = {
  coins: 500,
  energy: 100,
  inventory: [],
  giftReceived: false,
  shopUnlocked: false,
  secretUnlocked: false,
  mission: "Explore the town",
  form: "human",
  world: "town",
  friends: [],
  completedEndings: [],
};

const personalQuests: Record<string,{place:string;title:string;clue:string;reward:number}> = {
 Oliver:{place:"Square",title:"The Clock's Secret",clue:"Inside a hidden compartment you discover an old birthday invitation.",reward:90},
 Luna:{place:"Lake Dock",title:"Forgotten Invitations",clue:"A bundle of invitations rests beneath a loose dock plank.",reward:80},
 Theo:{place:"Forest Trail",title:"Giant Footprints",clue:"Three enormous footprints lead toward the forest.",reward:100}
};
const explorationHints:Record<string,string> = {"Oliver":"Search the town square near the old clock.","Luna":"Explore the Lake Dock and inspect the wooden planks.","Theo":"Follow the Forest Trail and look for unusual tracks."};
const forestTreasures = [
 {place:"Old Roots",name:"Amber Leaf",clue:"Where the oldest roots meet the western trail.",reward:20},
 {place:"Mossy Stone",name:"Moonstone",clue:"Look for a moss-covered stone north of the path.",reward:35},
 {place:"Quiet Clearing",name:"Tiny Golden Key",clue:"Search the quiet clearing on the eastern side.",reward:45}
];
const dinosaurSpecies=[{name:"Compsognathus",food:"Berries",reward:20},{name:"Triceratops",food:"Leaves",reward:30},{name:"Brachiosaurus",food:"Leaves",reward:45},{name:"Velociraptor",food:"Fish",reward:60},{name:"Golden T-Rex",food:"Fish",reward:100}];
const decorOptions:Record<string,string[]>={Theme:["Garden","Starlight","Jurassic"],Cake:["Strawberry","Chocolate","Vanilla"],Balloons:["Rose","Gold","Lavender"],Flowers:["Daisies","Roses","Wildflowers"],Lights:["Lanterns","Fairy lights","Candles"]};
const decorColors:Record<string,string>={Garden:"#9ab88b",Starlight:"#7778ad",Jurassic:"#b7a36e",Strawberry:"#e7a1b5",Chocolate:"#94694f",Vanilla:"#f2d9a2",Rose:"#e69aaa",Gold:"#e6bf65",Lavender:"#b8a0db",Daisies:"#fff4c4",Roses:"#d97c93",Wildflowers:"#b6a0e2"};
const brewIngredients=["Moon Petal","Forest Moss","Star Dust","Crystal Water"];
const brewRecipes=[
 {ingredients:["Moon Petal","Crystal Water"],name:"Moonlight Tonic",hint:"A flower that blooms at night needs pure water.",effect:"Restore 30 energy"},
 {ingredients:["Forest Moss","Star Dust"],name:"Forest Fortune",hint:"Combine the earth of the forest with the light of the sky.",effect:"Earn 40 BC"},
 {ingredients:["Moon Petal","Star Dust"],name:"Dream Elixir",hint:"Bring the moon and stars together.",effect:"Discover a magical memory and earn 25 BC"}
];
const friendshipLevel = (n:number) => n>=80?"Best friends":n>=60?"Close friends":n>=40?"Good friends":n>=20?"Friends":"Acquaintances";
const friendshipSecrets: Record<string,string> = {
 Lily:"I keep a recipe for a cake that reminds me of my childhood. One day I want to bake it for the whole town.",
 Oliver:"The old clock hides a compartment. I wonder who left it there.",
 Luna:"I sometimes leave invitations by the lake for people who feel forgotten.",
 Theo:"I found strange footprints near the woods. They were much bigger than mine.",
 Hazel:"Even magic cannot decide how a love story ends. That choice belongs to you."
};
const guestLines: Record<string,[string,string]> = {
 Happy:["I'm so excited to celebrate with you!","Let's make a wonderful birthday memory together."],
 Shy:["I'm a little nervous, but I'm happy you invited me.","Thank you for making me feel welcome."],
 Funny:["I came for the cake! Just kidding... mostly.","My birthday wish is unlimited snacks."],
 Quiet:["It's lovely to spend a peaceful day here.","I enjoy the little moments we share."],
 Adventurous:["Ready to discover something new today?","Let's explore beyond the village someday!"],
 Mysterious:["Something curious is waiting in this town.","Every birthday holds a secret worth discovering."]
};
const relationshipKey = (npc:NPC) => `${npc.guest?"guest":"resident"}:${npc.name}:${npc.image}`;
const shopOutfits = [
{"name":"Cozy Linen","price":100,"style":0,"color":"#c6b49a"},
{"name":"Denim Day","price":105,"style":1,"color":"#537ba5"},
{"name":"Coffee Break","price":110,"style":3,"color":"#946c55"},
{"name":"Sunday Walk","price":115,"style":4,"color":"#8fa88a"},
{"name":"City Casual","price":120,"style":5,"color":"#777a92"},
{"name":"April Blossom","price":135,"style":17,"color":"#edb1c4"},
{"name":"Summer Breeze","price":140,"style":16,"color":"#79c9d1"},
{"name":"Maple Harvest","price":145,"style":18,"color":"#b86b43"},
{"name":"Frost Evening","price":150,"style":21,"color":"#a9c7e5"},
{"name":"Rainy Morning","price":155,"style":23,"color":"#e4bd60"},
{"name":"Pearl Duchess","price":230,"style":22,"color":"#e7dcd1"},
{"name":"Amethyst Prince","price":235,"style":14,"color":"#8660a9"},
{"name":"Ivory Gala","price":240,"style":22,"color":"#eee4c9"},
{"name":"Rose Monarch","price":245,"style":14,"color":"#c77d91"},
{"name":"Velvet Court","price":250,"style":22,"color":"#6b405c"},
{"name":"Dawn Wizard","price":185,"style":12,"color":"#e4a96c"},
{"name":"Moss Ranger","price":190,"style":23,"color":"#577c56"},
{"name":"Twilight Witch","price":195,"style":12,"color":"#544567"},
{"name":"Cloud Spirit","price":200,"style":17,"color":"#d2e4f1"},
{"name":"Dragon Keeper","price":205,"style":14,"color":"#a94c45"},
{"name":"Cupcake Party","price":150,"style":20,"color":"#e7a7b8"},
{"name":"Candy Parade","price":155,"style":16,"color":"#a8a0db"},
{"name":"Balloon Festival","price":160,"style":17,"color":"#69b8b2"},
{"name":"Birthday Star","price":165,"style":14,"color":"#eac36a"},
{"name":"Rainbow Celebration","price":170,"style":22,"color":"#d98bc6"},
{"name":"Royal Emerald","price":230,"style":22,"color":"#397c66"},
{"name":"Royal Ruby","price":230,"style":22,"color":"#a84258"},
{"name":"Royal Sapphire","price":230,"style":22,"color":"#4164a1"},
{"name":"Moon Mage","price":180,"style":12,"color":"#7770aa"},
{"name":"Forest Fairy","price":170,"style":17,"color":"#8ab87b"},
{"name":"Crystal Knight","price":210,"style":14,"color":"#91a9c2"},
{"name":"Sunshine Party","price":130,"style":20,"color":"#eac36a"},
{"name":"Confetti Suit","price":150,"style":14,"color":"#d78eb5"},
{"name":"Birthday Velvet","price":190,"style":22,"color":"#9b527c"},
{"name":"Cake Shop Uniform","price":100,"style":24,"color":"#e5b7a2"},
{"name":"Cherry Picnic","price":100,"style":20,"color":"#d77c83"},
{"name":"Blueberry Sweater","price":110,"style":21,"color":"#7588b9"},
{"name":"Mint Garden Dress","price":120,"style":17,"color":"#86b9a0"},
{"name":"Autumn Explorer","price":130,"style":23,"color":"#b77c4f"},
{"name":"Lavender Tea Dress","price":125,"style":17,"color":"#b7a0cf"},
{"name":"Snowflake Coat","price":160,"style":18,"color":"#c2dce8"},
{"name":"Spring Artist","price":95,"style":24,"color":"#e2b4a0"},
{"name":"Forest Traveler","price":140,"style":23,"color":"#648a65"},
{"name":"Peach Sailor","price":105,"style":16,"color":"#e4a18a"},
{"name":"Starlight Ballroom","price":240,"style":22,"color":"#52629b"},
{name:"Rose Garden Dress",price:120,style:17,color:"#b97991"},
{name:"Midnight Explorer",price:150,style:23,color:"#464e78"},
{name:"Winter Cardigan",price:110,style:18,color:"#91b9ce"},
{name:"Royal Ballroom Dress",price:220,style:22,color:"#a58bc2"},
{name:"Golden Birthday Suit",price:180,style:14,color:"#c79b55"}
];
const accessories = [{"name":"Pearl Crown","price":70,"color":15195345},{"name":"Rose Crown","price":75,"color":14257573},{"name":"Emerald Crown","price":80,"color":3767398},{"name":"Star Crown","price":85,"color":15385450},{"name":"Peach Bow","price":90,"color":14983562},{"name":"Mint Bow","price":95,"color":8829344},{"name":"Velvet Bow","price":100,"color":7028828},{"name":"Rainbow Bow","price":105,"color":11051227},{"name":"Wizard Hat","price":110,"color":7827626},{"name":"Garden Hat","price":115,"color":7838595},{"name":"Party Hat","price":120,"color":14126773},{"name":"Winter Hat","price":125,"color":9550286},{"name":"Ruby Glasses","price":130,"color":12144484},{"name":"Ocean Glasses","price":135,"color":5742277},{"name":"Golden Glasses","price":140,"color":15385450},{"name":"Moon Clip","price":145,"color":12105192},{"name":"Star Clip","price":150,"color":15252581},{"name":"Flower Clip","price":155,"color":14261669},{"name":"Silver Headband","price":160,"color":13161439},{"name":"Pink Headband","price":165,"color":14257573},{name:"Rose Bow",price:60,color:0xd98da5},{name:"Golden Crown",price:120,color:0xeac36a},{name:"Forest Bow",price:80,color:0x83b28a},{name:"Moon Crown",price:140,color:0xb8b5e8},{name:"Ruby Bow",price:90,color:0xb94f64},{name:"Ocean Bow",price:85,color:0x579ec5},{name:"Lavender Bow",price:75,color:0xa58bc2},{name:"Silver Crown",price:130,color:0xc8d3df},{name:"Sunflower Bow",price:70,color:0xe8bc65},{name:"Winter Bow",price:95,color:0xbce3ed}];
const SAVE_KEY = "birthday-world-animal-v1";

function progressKey(party: Party | null) {
  if (!party) return SAVE_KEY;
  return party.gameId ? `${SAVE_KEY}-party:${party.gameId}` : `${SAVE_KEY}-party`;
}

export default function PlayPage() {
  const [shopCategory,setShopCategory]=useState("All");
  const [shopSearch,setShopSearch]=useState("");
  const [shopPreview,setShopPreview]=useState<{kind:"outfit"|"accessory";name:string}|null>(null);
  const container = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenAvailable, setFullscreenAvailable] = useState(false);

  useEffect(() => {
    setFullscreenAvailable(document.fullscreenEnabled);
    const synchronize = () => setFullscreen(document.fullscreenElement === stage.current);
    document.addEventListener("fullscreenchange", synchronize);
    return () => document.removeEventListener("fullscreenchange", synchronize);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === stage.current) await document.exitFullscreen();
      else await stage.current?.requestFullscreen();
    } catch {
      setNotice("Use F11 in Chrome to enter or exit browser fullscreen.");
    }
  }
  const dialogueOpen = useRef(false);
  const touchMove=useRef({x:0,y:0});
  const touchAction=useRef(false);
  const touchRun=useRef(false);
  const [runHeld,setRunHeld]=useState(false);
  function releaseRun(){touchRun.current=false;setRunHeld(false);}
  const [stick,setStick]=useState({x:0,y:0});
  const [touchDevice,setTouchDevice]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(pointer: coarse)");
    const sync=()=>setTouchDevice(media.matches||navigator.maxTouchPoints>0);
    sync();media.addEventListener("change",sync);
    const reset=()=>{touchMove.current={x:0,y:0};setStick({x:0,y:0});touchAction.current=false;touchRun.current=false;setRunHeld(false);};
    window.addEventListener("blur",reset);
    return()=>{media.removeEventListener("change",sync);window.removeEventListener("blur",reset);};
  },[]);
  function moveStick(e:React.PointerEvent<HTMLDivElement>){
    const rect=e.currentTarget.getBoundingClientRect(),x=(e.clientX-rect.left-rect.width/2)/(rect.width/2),y=(e.clientY-rect.top-rect.height/2)/(rect.height/2),length=Math.max(1,Math.hypot(x,y));
    const next={x:x/length,y:y/length};touchMove.current=Math.hypot(x,y)<.12?{x:0,y:0}:next;setStick(next);
  }
  function releaseStick(){touchMove.current={x:0,y:0};setStick({x:0,y:0});}

  const townReturn = useRef<Place | null>(null);
  const [room, setRoom] = useState<Room>("town");
  const [place, setPlace] = useState<Place | null>(null);
  const [audioOn,setAudioOn]=useState(false);
  const [volume,setVolume]=useState(35);
  const [musicVolume,setMusicVolume]=useState(35);
  const musicGainRef=useRef<GainNode|null>(null);
  const [showAudio,setShowAudio]=useState(false);
  const [showHudMenu,setShowHudMenu]=useState(false);
  const audioRef=useRef<AudioContext|null>(null);
  const gainRef=useRef<GainNode|null>(null);
  const audioEnabled=useRef(false);
  function tone(hz:number,length:number,level:number,type:OscillatorType="sine",music=false){
    const ctx=audioRef.current,master=music?musicGainRef.current:gainRef.current;
    if(!audioEnabled.current||!ctx||!master||ctx.state!=="running")return;
    const osc=ctx.createOscillator(),env=ctx.createGain(),t=ctx.currentTime;
    osc.type=type;osc.frequency.value=hz;env.gain.setValueAtTime(0.0001,t);
    env.gain.exponentialRampToValueAtTime(level,t+0.015);
    env.gain.exponentialRampToValueAtTime(0.0001,t+length);
    osc.connect(env);env.connect(master);osc.start(t);osc.stop(t+length+0.02);
    osc.onended=()=>{osc.disconnect();env.disconnect();};
  }
  async function toggleAudio(){
    if(audioEnabled.current){audioEnabled.current=false;setAudioOn(false);if(gainRef.current&&audioRef.current)gainRef.current.gain.setTargetAtTime(0,audioRef.current.currentTime,.03);return;}
    try{
      if(!audioRef.current){const ctx=new AudioContext();audioRef.current=ctx;gainRef.current=ctx.createGain();gainRef.current.connect(ctx.destination);musicGainRef.current=ctx.createGain();musicGainRef.current.gain.value=0;musicGainRef.current.connect(ctx.destination);}
      await audioRef.current.resume();
      audioEnabled.current=true;setAudioOn(true);musicGainRef.current?.gain.setTargetAtTime(musicVolume/100,audioRef.current.currentTime,.03);gainRef.current!.gain.setTargetAtTime(volume/100,audioRef.current.currentTime,.03);
      tone(660,.18,.09,"triangle");
    }catch{setAudioOn(false);audioEnabled.current=false;}
  }
  useEffect(()=>{if(audioRef.current&&gainRef.current)gainRef.current.gain.setTargetAtTime(audioOn?volume/100:0,audioRef.current.currentTime,.03);},[volume,audioOn]);
  useEffect(()=>{if(audioRef.current&&musicGainRef.current)musicGainRef.current.gain.setTargetAtTime(audioOn?musicVolume/100:0,audioRef.current.currentTime,.03);},[musicVolume,audioOn]);
  useEffect(()=>{
    if(!audioOn)return;
    const themes:Record<string,{notes:number[];beat:number;root:number}> = {
      town:{notes:[60,64,67,72,69,67,64,62,57,60,64,69,67,65,62,60],beat:650,root:48},
      forest:{notes:[57,60,64,67,64,60,0,55,57,62,65,69,65,62,0,57],beat:820,root:45},
      magic:{notes:[60,63,67,71,74,71,67,63,58,62,65,69,72,69,65,62],beat:520,root:48},
      bakery:{notes:[65,69,72,69,67,64,67,72,74,72,69,65,67,64,62,65],beat:480,root:53},
      home:{notes:[60,64,67,64,0,62,65,62,57,60,64,60,0,55,59,60],beat:900,root:48}
    };
    const theme=themes[room]??themes.town;
    const hz=(m:number)=>440*Math.pow(2,(m-69)/12);
    let i=0;
    const play=()=>{if(document.hidden)return;const n=theme.notes[i%theme.notes.length];if(n){tone(hz(n),theme.beat/1000*.92,.055,"triangle",true);tone(hz(n+12),.22,.012,"sine",true);}if(i%4===0){const root=theme.root+(i%8===4?5:0);tone(hz(root),theme.beat/1000*3.5,.035,"sine",true);tone(hz(root+7),theme.beat/1000*2.8,.018,"sine",true);}i++;};
    play();const timer=window.setInterval(play,theme.beat);
    return()=>window.clearInterval(timer);
  },[audioOn,room]);
  useEffect(()=>()=>{audioEnabled.current=false;void audioRef.current?.close();audioRef.current=null;gainRef.current=null;musicGainRef.current=null;},[]);
  const [dayMinute,setDayMinute]=useState(480);
  const night=dayMinute>=1200||dayMinute<360;
  const setNight=(value:boolean)=>setDayMinute(value?1260:480);
  const minuteRef=useRef(dayMinute);
  useEffect(()=>{minuteRef.current=dayMinute;},[dayMinute]);
  const nightRef=useRef(night);
  useEffect(()=>{nightRef.current=night;},[night]);
  useEffect(()=>{
    const timer=window.setInterval(()=>setDayMinute(v=>(v+6)%1440),1000);
    return ()=>window.clearInterval(timer);
  },[]);
  const dusk=dayMinute>=1080&&dayMinute<1200;
  const dawn=dayMinute>=360&&dayMinute<480;

  const [fair,setFair]=useState<{kind:"rings"|"prize"|"memory";target:number;step:number;phase:"show"|"play"|"won"|"lost";sequence:number[]}|null>(null);
  const [ringPosition,setRingPosition]=useState(0);
  useEffect(()=>{if(fair?.kind!=="rings"||fair.phase!=="play")return;const start=performance.now();const timer=window.setInterval(()=>setRingPosition(Math.abs(((performance.now()-start)/12)%200-100)),30);return()=>window.clearInterval(timer);},[fair?.kind,fair?.phase]);
  const [dinoEncounter,setDinoEncounter]=useState<number|null>(null);
  const [dinoResult,setDinoResult]=useState("");
  const [brewSelection,setBrewSelection]=useState<string[]>([]);
  const [brewResult,setBrewResult]=useState("");
  const [fishing,setFishing]=useState<"idle"|"waiting"|"bite"|"missed"|"caught">("idle");
  const [fishName,setFishName]=useState("");
  useEffect(()=>{
    if(fishing!=="waiting"&&fishing!=="bite")return;
    const timer=window.setTimeout(()=>setFishing(fishing==="waiting"?"bite":"missed"),fishing==="waiting"?1500+Math.random()*3000:1500);
    return ()=>window.clearTimeout(timer);
  },[fishing]);
  const [baking, setBaking] = useState<{recipe:string[];step:number;phase:"memorize"|"play"|"won"|"lost"}|null>(null);
  const [progress, setProgress] =
    useState<Progress>(initialProgress);

  const kingdomProgressRef = useRef(progress);
  useEffect(()=>{kingdomProgressRef.current=progress;},[progress]);
  const [loaded, setLoaded] = useState(false);
  const [party, setParty] = useState<Party | null>(null);
  const saveKey = progressKey(party);

  const [festivalDate,setFestivalDate]=useState<Date|null>(null);
  useEffect(()=>{const refresh=()=>setFestivalDate(new Date());refresh();const timer=window.setInterval(refresh,30000);window.addEventListener("focus",refresh);return()=>{window.clearInterval(timer);window.removeEventListener("focus",refresh);};},[]);
  const birthdayCountdown=party&&festivalDate?birthdayDays(party.birthday,festivalDate):null;
  const birthdayDecorationStage=birthdayCountdown===null?0:birthdayCountdown===0?3:birthdayCountdown<=3?2:birthdayCountdown<=7?1:0;
  const birthdayDecorationRef=useRef(birthdayDecorationStage);
  useEffect(()=>{birthdayDecorationRef.current=birthdayDecorationStage;},[birthdayDecorationStage]);
  const birthdayYear=birthdayCountdown===0&&festivalDate?festivalDate.getFullYear():null;
  useEffect(()=>{if(birthdayYear===null)setPartyOpen(false);},[birthdayYear]);
  const festivalMonth=festivalDate?festivalDate.getMonth()+1:12;
  const festivalSeason=festivalMonth>=3&&festivalMonth<=5?"spring":festivalMonth>=6&&festivalMonth<=8?"summer":festivalMonth>=9&&festivalMonth<=11?"autumn":"winter";
  const festivalYear=(festivalDate?.getFullYear()??0)-(festivalMonth<=2?1:0);
  const festivalKey=festivalYear+"-"+festivalSeason;
  const festival={spring:{name:"Blossom Festival",place:"Flower Shop",task:"Share a spring bouquet",reward:60},summer:{name:"Ocean Festival",place:"Lake Dock",task:"Celebrate by the water",reward:70},autumn:{name:"Harvest Festival",place:"Produce Stand",task:"Share the harvest",reward:80},winter:{name:"Festival of Lights",place:"Birthday Fair",task:"Light a winter lantern",reward:70}}[festivalSeason];
  const preparationYear=festivalDate&&birthdayCountdown!==null?String(new Date(festivalDate.getFullYear(),festivalDate.getMonth(),festivalDate.getDate()+birthdayCountdown).getFullYear()):"";
  const preparationOpen=birthdayCountdown!==null&&birthdayCountdown>=1&&birthdayCountdown<=7;
  const preparationTasks=[{name:"Lily",task:"Plan the birthday cake",line:"I have a special cake recipe in mind!"},{name:"Oliver",task:"Plan the party decorations",line:"Let's make the town sparkle!"},{name:"Grandma Rose",task:"Plan a birthday wish",line:"Every birthday deserves a little magic."}];
  const prepared=progress.birthdayPreparations?.[preparationYear]??[];
  const birthdayGiftArt:Record<string,string>={"Birthday Recipe Card":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAYFBMVEXjZlfqmWWiWS74l5aYMyhjKBsuDQx0VBr8ybH448/UXTivlCyuZU39fYbcozbPOzBgSkiriWmtPkKomJb8wyP9ylIAAAD92a0vCwr94rr8xpT0p3P5uIb86MhPFhJuJhos/kvtAAAAIHRSTlP/////////////////////////////AP///////////5AZI3QAAANvSURBVHic1Zbnchs7DIVBsGzRRkpuMcH+/m95D7haucxNZvIzGNnyrPChHIC06O03jf4QYBP5LUDsan9KXMB3fz35Iau1ROHtLcib9/7v/wckaBnfO/5a7fqNiDa5SfD3W/gJwLd7kMCi8VcLAk/8ne9fa3sBt9uNZVmCs2QVob4sfLvJs1R76fACPMN72wTF2Gi7J/IAvLodEjoXI19KWnxctu3Yml+7d85pCpiIy6UU4sLhHRDYItsW/21b6+SmQSEoUQrvVHYu+5lCgSCo2nqpzfxzX53tGp80CCIbmBsxe/8Cgo8KWPKtra31Dm8n4ouaYR5ZbbwDQnaFKjB4t+YIAmhc4sExxlwN/CmPcgGqCwjN4WY11hCxM3GaKXkFYN6BKaS120YopjsFe0spxWpMnUzmJdc86AKcFrP16d6DjtmKKeVMEMEstyXnOngOcfZA6/Du4ehBnT1Z7w/NEO8x4ndkXpi1JsMygY6SVPduH5YNCaH6lExKAFYAmGhckGOYIs85oFu3+xWgqeZg9U97jqbFZ+cg0Hi/AG3Deey09aRtopyUth75iNV9BIx8WI1NlXImz/AgfF/3h6fdcYrIaVeDYYcrg6zTXwgapmluf9iHq6a1M4lOooZr+cI8NEhA8ZngaO4RsYgNenoFMLya5QnIHLONndEjKzGaOse2pmj2jvjxHPbZg2BSesgwD7RsIgQdFb3U1hibRX2OTyfxbFrgj9fRqcIbC5pSJ3tUol23pg536Pg0xwQCf/tLk4hDEIxW96iZSvOsIralHe+8/ECKcC6fBEB+uD7nBPfofD33Lmbah5/7weh6AkHFEtvZ9adGqe3kih6JbAqPNLd8niIJ1yUgTpixFDlpRWkMvht2wzk+E2H/0EKBsK9bY+yOPFaOb5olMw7dVRZUjdkYRpYPQGFfejK6/Eu6DBqgtLnks6TwATBmVK7q5Q3rcqeqAqdnEg9R5Jr0CdRh6EhAFsarXUkyleGHh0r8upeeJY1iRipzt3GcQXB047yjTvsEhFIGLjnUjNOvyiYzcG41MJrPtVbaP2fwQ7gcqcEwh9F3MoQ1mb1iZIW5fAImg6fwzpgCO6dXpfcOzjm7iiLNV+Ct42JE0fhR5+uSPs35U6RPgAzcePhwLssXw8Pz6af/olfgX9mf8tXhV/Yfr56hwRPWbE4AAAAASUVORK5CYII=","Handmade Party Lantern":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAYFBMVEXyoSj73l7YYiOWMR9gHBWnUyL6oqD84qj7yivlYV7upVD62sauS06xkStqT05xSBWoPUS1gVOxoJ4qExVbP0DANRr8fYIAAAA1CwtLExE7EhH999RqGhaqOSf6qCz9/OO5IC9uAAAAIHRSTlP//////////////////////////////wD//////////zgR+CsAAANrSURBVHiclZaLduQ2CIZBIMmS7dy27YAu9vu/5SLPbhK7003KmTNXPvEjARq4/U+DB99pKSL6beCp4GHlr+8B4qMj8t5h+vEdQBDlsCJZw9eAvDp5+iVNsrx9CRT4SFYoPsj8GsHLZ3nfAGgARxIWLpdvAGxPEMF5eVP3VQTmJ++kOIfZkYjjW5E/AbLqTT2w82BHocC2tTc9JD4GCkBRMU/y4L3Sm0rdVW8SQnkMeFiypUvUVJVFtUasrzrPQeYr8GRqTVKN4i0FxM13iiFhrDWYpXIFTI74WqdalXBZsHfHcQ7J15hSmANfAJG8eo2AlfrfmCJiIza/kFpsYWntAohYltzqnGPvmBJjXF7UVp5jCiStJ70A2YNFUCYyLWlZiF9eOAVuTVujJpddKusK6zP3xgS43+pea4wRmVJSC5fSP+H9KA7Ait96smVA5yMAIjgz74k1pKAlpDSrnndJMnTv7XEH4A5QCykq0Ty2Vs8Am37ngPRuTLYzTWMIswHDP56BQgB3xw3u5qyg1JaO5I/XEOQUwZJQAOrgusk53IEX84+2jLgQlnuI9witWYXSALL5b0eINhaelVU4UNETYK1jiZLz5m7eO2wbTBIDmXZrKk6nbR3GHW1l4LH2NO0RJkAJaqVqI+em11oatY1DOeWRcNz3AXjaNg0fzmdJfSy92WZZxe67HXZF6BbPdXkIlO42022ZTLgPqxMC2RFifxyhqEmHic0JpwEA5tzQhI0IH139Djwp4LRNvBmw71PdJ3x1hNNEY3joBSjF5gVEBKThtGOcLILP9h7Js3h/BVbQtk3Wy0dDW43HaTKgD6BptRlyBsSvG23mC+Zjyxtg/eCdN8C3fZrXVc7lbfOLZPYuct8wbznkjEjdGdAt8/i8PssnwCoPeYkV6xga2UbL0XJWfuCYmK3+5McnSVal68q+ThGnagfL7m6s9s5qW71fT3NJi53Ps5VNzFU0VlqWaINgDsvCamNKvaVwSrqI8vpcTM8cuda2LJkWDoES0wJbU1mv23rMJdWuL5pzGBnMMdrQSAuNNpDrSRdLwpdGbjPRR71aP2y/U1n+XUtF7PL3djuPRsN3g2N6uMfVasPJOlOlNPltYyaod/wfgAnl3onefy+jx0nlfGud7jj5dX1+/nS95B79m/mj/QTqCZqsm2mK7wAAAABJRU5ErkJggg==","Lucky Birthday Charm":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAYFBMVEX81130nCb63uDcm9X88ZudX6JULVZaHx00DxjWahyXNhr1r0msSyT8xDhtTlrDe8M9HkB6RYSRV3Gwl5rFnK+5dcG/g8vTdUDKdbAAAAA1FzM2Cw1LFBPZl9Tnp9n6qSc9UfNmAAAAIHRSTlP/////////////////////////////////AP///////+NovlAAAANQSURBVHiclZaLdqM4DIZl+SJjCOTS7i62gPd/y/mVNG1KmtkZ9fSkxfqsXxeb0PyXRq8Wcs5/A6TMYWvtzwFxxRVqPwT5EZCxay235vQ5xgNwTDXVan/lcN16VLoBtd6efweqX1bP3lbah2Pp8JnSzMwx74E6+ZXXZfHYTEkbMm69ylyZ7blPeyDFuLAH4H3NzUkgdV1LZ15WA2KsPwHr8h5P0afUaKbSckLIxf8M1Oi9SVriKZ04BqIG5bBrBH96Bt6RtAGLj2lRR5t6b2FvQKx5DyCAmUcWUUNBFiV5hPUGrM/ANHE6Ho8JrajHYUCVBqd1wRYobOSnHOqUzCJ+UpRgZS1OQaebxWkPLNA7pTqd4iIiJKShyymOtUYULib/DRAMhTXAW1XSUFpfOnJaNI4xHk9TjI+Ng+jMK6QcUe24JiTwpszodunEHh2P0d9TuAJovlUO1Ymrz8Ogs7JzAbM6nFGoOMX6NX4mqWY001sTOIsOzfzZbUFaY8kcp8lbU2/INYdLfbu6n7uzqIoyBQN6vZyjVPYTxgMdXS/1nnQ2d04lhIDCiws8b1tHOgsrJCOAjWWq9wgZ/eWoGLgDzDkE4A0fpcmq8yggllgfJOHs5NSVEhwxggQAG6xnvtjdcRG2c/LQh5qrR9Exoc7xFTGA8C+FgEOkCcQjYLeDDsIldA4IQgAADjuAmFWhYT/eYQOEoQZhwjZThv2pD4Q5nOvbHhC130DuanyVZ4YRwRy2edwBymLaNKD+qBEc7/5WXJH7vndA+xkLIK5aZncIN2TAwZs19DtADjgmRAOP0BSsywdLphswsXBFLvsI+UDo1/bWaKPPksJyu0Ylym13kSkdqKDg1rrtCxBz63vCLdW+A6M4uVUpYIi6AzQZUdTS054+/b+q1GEto3Odw+4DddeZ6nCFI2OiPu+BNFoq7WBaNDchgADaTVvLTxE+4mDHXGTlXIg69AybSwju4cXy/EJRDf+t0jcIp1ZEXLf17XeAKWv/9i0jrTw4Gfq+yW+BHBd/RgnGccziev3+bvwBqH7m+3HJzu1ejM8AjjCAD+JSZP4fABfv/AXMT6/3Z6Au78vyD9f9wktJpunzBP8RgKxf7v/im0B97f/628wr+wVvkaXWNY2imwAAAABJRU5ErkJggg=="};
  const birthdayGifts=[{name:"Lily",gift:"Birthday Recipe Card",line:"A little recipe to remember your special day."},{name:"Oliver",gift:"Handmade Party Lantern",line:"May your next adventure shine brightly!"},{name:"Grandma Rose",gift:"Lucky Birthday Charm",line:"Keep a little birthday magic with you."}];
  const surpriseReady=birthdayYear!==null&&preparationTasks.every(t=>prepared.includes(t.name));
  const surpriseSeen=birthdayYear!==null&&(progress.birthdaySurpriseYears??[]).includes(birthdayYear);
  const birthdayClaimed = progress.birthdayClaimedYear === birthdayYear;
  const [activeNPC, setActiveNPC] =
    useState<NPC | null>(null);

  const [message, setMessage] = useState("");
  const [passportNotice,setPassportNotice]=useState("");
  useEffect(()=>{if(!passportNotice)return;const timer=window.setTimeout(()=>setPassportNotice(""),4000);return ()=>window.clearTimeout(timer);},[passportNotice]);
  const [kingdomNotice,setKingdomNotice]=useState("");
  const [pendingAnimalPurchase,setPendingAnimalPurchase]=useState<string|null>(null);
  useEffect(()=>{if(!kingdomNotice)return;const timer=window.setTimeout(()=>setKingdomNotice(""),3500);return ()=>window.clearTimeout(timer);},[kingdomNotice]);
  const [notice, setNotice] = useState("");
  const [nearby, setNearby] = useState("");
  const [showInventory, setShowInventory] = useState(false);
  const [showAlbum, setShowAlbum] = useState(false);
  const [showJournal,setShowJournal]=useState(false);
  const [showMap,setShowMap]=useState(false);
  const [mapRegion,setMapRegion]=useState("town");
  const [transforming, setTransforming] = useState(false);
  const [partyOpen, setPartyOpen] = useState(false);
  const [birthdayScene,setBirthdayScene]=useState<number|null>(null);
  useEffect(()=>{if(birthdayYear===null||!partyOpen)setBirthdayScene(null);},[birthdayYear,partyOpen]);
  const [storyOpen, setStoryOpen] = useState(false);
  const [activeEnding, setActiveEnding] =
    useState<Ending | null>(null);

  const [saveError, setSaveError] = useState(false);

  const {
    coins,
    inventory,
    mission,
    form,
    world,
    friends,
    shopUnlocked,
    secretUnlocked,
    completedEndings,
  } = progress;
  const currentDiscovery = world === "animal" ? "animal" : discoveryRegions.some(r=>r.id===room)?room:"town";
  const passportRegions = new Set(lifetimeRegions(progress));
  const passportCount = discoveryRegions.filter(r=>passportRegions.has(r.id)).length;
  const discoveredCount = discoveryRegions.filter(r=>(progress.discoveredRegions??[]).includes(r.id)).length;
  useEffect(()=>{
    if(!loaded)return;
    const p=kingdomProgressRef.current;
    if((p.discoveredRegions??[]).includes(currentDiscovery))return;
    const previous=new Set([...(p.passportRegions??[]),...(p.discoveredRegions??[])]);
    if(!previous.has(currentDiscovery)){
      const name=discoveryRegions.find(r=>r.id===currentDiscovery)?.name??currentDiscovery;
      const complete=discoveryRegions.every(r=>r.id===currentDiscovery||previous.has(r.id));
      setPassportNotice(complete?"Passport complete! All 11 regions discovered.":"New passport stamp: "+name);
      tone(660,0.16,0.08);tone(complete?1047:880,0.3,0.06);
    }
    setProgress(p=>(p.discoveredRegions??[]).includes(currentDiscovery)?p:{...p,discoveredRegions:[...(p.discoveredRegions??[]),currentDiscovery]});
  },[loaded,currentDiscovery]);
  const equippedOutfit = shopOutfits.find(o=>o.name===progress.equippedOutfit);
  const accessoryRef = useRef(progress.accessory);
  const farmPlantRef=useRef(progress.farmPlantedAt);
  useEffect(()=>{farmPlantRef.current=progress.farmPlantedAt;},[progress.farmPlantedAt]);
  useEffect(()=>{accessoryRef.current=progress.accessory;},[progress.accessory]);
  const energy = Math.max(0, Math.min(100, progress.energy ?? 100));

  useEffect(() => {
    try {
      const savedParty = readParty();
      setParty(savedParty);
      if(savedParty){
        const profile=JSON.parse(localStorage.getItem("birthdayWorldProfile")??"null");
        if(profile?.appearanceMode==="illustrated"){
          renderIllustratedSprite(normalizeAppearance(profile.illustratedAppearance).look).then(sprite=>setParty(current=>current===savedParty?{...current,illustratedSprite:sprite}:current)).catch(error=>console.warn("Illustrated character unavailable; using preset.",error));
        }
      }

      const saved = localStorage.getItem(progressKey(savedParty));

      if (saved) {
        setProgress({
          ...initialProgress,
          ...JSON.parse(saved),
        });
      }
    } catch {
      setSaveError(true);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(
        saveKey,
        JSON.stringify(progress)
      );
    } catch {
      setSaveError(true);
    }
  }, [progress, loaded, saveKey]);

  useEffect(() => {
    if (!transforming) return;

    const timer = window.setTimeout(() => {
      setTransforming(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [transforming]);

  function closeDialogue() {
    dialogueOpen.current = false;
    setActiveNPC(null);
    setStoryOpen(false);
    setMessage("");
  }

  useEffect(() => {
    if (!loaded) return;

    let game: import("phaser").Game | undefined;
    let cancelled = false;

    const expanded = world === "town" && room === "town";
    const factor = expanded ? 2 : 1;
    const month = party?.birthday ? Number(party.birthday.split("-")[1]) : new Date().getMonth() + 1;
    const season = month >= 3 && month <= 5 ? "spring" : month >= 6 && month <= 8 ? "summer" : month >= 9 && month <= 11 ? "autumn" : "winter";
    const grass = season === "winter" ? [0xc4d5d7,0xcbdcde,0xd4e2e3,0xbacfd2] : season === "autumn" ? [0x9c9161,0xa79a68,0xada16e,0x99895c] : season === "spring" ? [0x83a678,0x89ad7e,0x90b284,0x7d9e72] : [0x78916a,0x7b946c,0x7e966e,0x819970];
    const mapWidth = 960 * factor, mapHeight = 600 * factor;
    const scalePlace = <T extends Place>(p: T): T => ({ ...p, x: p.x * factor, y: p.y * factor });
    const currentNPCs = (world === "animal" ? animals : room === "town" ? [...humans.filter(npc => !witches.includes(npc.name)), ...(party?.guests ?? [])] : room === "magic" ? humans.filter(npc => witches.includes(npc.name)).map((npc,i) => ({...npc,x:[220,350,610,740][i],y:[310,400,400,310][i]})) : regionalResidents[room]??[]).map(scalePlace);
    const places = (world === "animal" ? [...kingdomQuestSpots,...animalTreasures,{name:"Royal Treasure Chest",x:450,y:210}] : roomFeatures[room]).map(scalePlace);
    const placeAvailable = (marker: Place) => { const spot = world === "animal" ? kingdomQuestSpots.find(s=>s.name===marker.name) : undefined; const p=kingdomProgressRef.current; if(world==="animal"&&animalTreasures.some(t=>t.name===marker.name))return !(p.animalTreasures??[]).includes(marker.name); return !spot || (!(p.kingdomFavorCollected ?? []).includes(spot.owner) && !p.friends.includes(spot.owner)); };
    const obstacles = world === "animal" ? [] : obstaclesByRoom[room].map(([x,y,w,h]) => [x*factor,y*factor,w*factor,h*factor]);
    const fixedInterior = world === "town" && ["home","bakery","market","magic","library","florist","hall","academy"].includes(room);
    const decorativeObstacles: Partial<Record<Room,number[][]>> = {library:[[175,350,78,65],[785,350,78,65],[260,450,84,48],[700,450,84,48]],home:[[735,415,130,55],[130,205,76,42],[480,165,80,32]],market:[[110,453,36,22],[850,453,36,22],[480,330,94,40],[190,350,100,50],[780,340,100,48],[330,455,70,50]],bakery:[[145,467,48,24],[815,467,48,24],[155,205,88,60],[300,410,100,76],[650,455,100,76]],florist:[[110,459,26,22],[850,459,26,22],[235,340,110,58],[725,390,100,60]],hall:[[115,447,38,34],[845,447,38,34],[240,340,120,58],[730,345,100,55]],magic:[[110,450,40,20],[850,450,40,20],[235,390,100,48],[755,460,96,44]]};
    const zoom = expanded ? 1.05 : 1;
    const blocked = (px: number, py: number) => (fixedInterior && (px < 65 || px > mapWidth-65 || py < 145 || py > 530)) || [...obstacles,...(fixedInterior ? decorativeObstacles[room]??[] : [])].some(([x, y, w, h]) => Math.abs(px - x) < w / 2 + 9 && Math.abs(py - y) < h / 2 + 5);

    async function startGame() {
      const Phaser = (await import("phaser")).default;

      if (cancelled || !container.current) return;

      class BirthdayScene extends Phaser.Scene {
        player!: Phaser.GameObjects.Image;
        animalAdornment?: Phaser.GameObjects.Image;
        animalNeckAdornment?: Phaser.GameObjects.Image;
        cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
        keys!: Record<string, Phaser.Input.Keyboard.Key>;

        playerShadow!: Phaser.GameObjects.Ellipse;
        accessoryArt!: Phaser.GameObjects.Graphics;
        lastNearby = "";
        destination: { x: number; y: number } | null = null;
        destinationPlace: Place | null = null;
        lastStepSound=0;
        windowLights?: Phaser.GameObjects.Graphics;
        cropArt?: Phaser.GameObjects.Graphics;
        streetLights?: Phaser.GameObjects.Graphics;
        waterArt?: Phaser.GameObjects.Graphics;
        fountainWater?: Phaser.GameObjects.Graphics;
        ambientArt?: Phaser.GameObjects.Graphics;
        residents: {npc:NPC;sprite:Phaser.GameObjects.Image;indicator:Phaser.GameObjects.Graphics;homeX:number;homeY:number;shadow:Phaser.GameObjects.Ellipse;label:Phaser.GameObjects.Text}[] = [];
        destinationNPC: NPC | null = null;
        waypoints: {x:number;y:number}[] = [];

        navigate(x:number,y:number) {
          const step=20, cols=Math.floor((mapWidth-70)/step)+1, rows=Math.floor((mapHeight-100)/step)+1;
          const point=(id:number)=>({x:35+(id%cols)*step,y:50+Math.floor(id/cols)*step});
          const valid=(id:number)=>{const p=point(id);return !blocked(p.x,p.y);};
          const clear=(a:{x:number;y:number},b:{x:number;y:number})=>{const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/5));for(let i=1;i<=n;i++)if(blocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true;};
          const nearest=(x:number,y:number,from?:{x:number;y:number})=>{let best=-1,dist=Infinity;for(let i=0;i<cols*rows;i++){const p=point(i),d=Math.hypot(p.x-x,p.y-y);if(d<dist&&valid(i)&&(!from||clear(from,p))){best=i;dist=d;}}return best;};
          const start=nearest(this.player.x,this.player.y,this.player),goal=nearest(x,y);
          this.waypoints=[];this.destination=null;
          if(start<0||goal<0)return;
          const end=point(goal),heuristic=(id:number)=>{const p=point(id);return Math.abs(p.x-end.x)+Math.abs(p.y-end.y);};
          const open=new Set<number>([start]),cost=new Map<number,number>([[start,0]]),parent=new Map<number,number>();
          while(open.size){
            let current=-1,best=Infinity;for(const id of open){const f=cost.get(id)!+heuristic(id);if(f<best){best=f;current=id;}}
            if(current===goal){const path=[point(current)];while(parent.has(current)){current=parent.get(current)!;path.unshift(point(current));}if(!blocked(x,y)&&clear(end,{x,y}))path.push({x,y});this.waypoints=path;this.destination=this.waypoints.shift()??null;return;}
            open.delete(current);const col=current%cols,row=Math.floor(current/cols);
            for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){const c=col+dc,r=row+dr;if(c<0||c>=cols||r<0||r>=rows)continue;const next=r*cols+c;if(!valid(next)||!clear(point(current),point(next)))continue;const g=cost.get(current)!+step;if(g<(cost.get(next)??Infinity)){cost.set(next,g);parent.set(next,current);open.add(next);}}
          }
          this.destinationPlace=null;
        }

        constructor() {
          super("BirthdayScene");
        }

        preload() {
          if(form === "cat") animalAccessorySprites.forEach((data,i)=>this.load.image("animal-accessory-"+i,"data:image/png;base64,"+data));
          if(form==="cat") this.load.image("animal-accessory-7","data:image/png;base64,"+animalTreasureSprites[5]);
          if (world === "animal") animalTreasureSprites.forEach((data,i)=>this.load.image("animal-treasure-"+i,"data:image/png;base64,"+data));
          if (world === "animal") kingdomSpriteData.forEach((data,i)=>this.load.image("kingdom-item-"+i,"data:image/png;base64,"+data));
          this.load.image(
            "map",
            world === "animal"
              ? "/assets/maps/animal-kingdom.png"
              : "/assets/backgrounds/birthday-town.png"
          );

          this.load.image(
            "player",
            form === "cat"
              ? "/assets/animals/player-cat.png"
              : party?.illustratedSprite ? party.illustratedSprite : party?.customColors ? customAvatarUrl(equippedOutfit ? {...party.customColors,clothes:equippedOutfit.color} : party.customColors,party.hairStyle,equippedOutfit?.style ?? party.outfit,party.accessory) : `/assets/characters/${party?.avatar ?? "preset-1"}.png`
          );

          for (const key of ["house-rose", "bakery", "house-purple", "gift-shop", "house-blue", "house-gold", "library", "flower-shop", "town-hall", "tree-" + season, season === "winter" ? "pine-snow" : "pine"]) {
            this.load.image("village-" + key, `/assets/village/${key}.png`);
          }
          for (const image of new Set(currentNPCs.map((npc) => npc.image))) {
            this.load.image(image, `/assets/${image}.png`);
          }
        }

        create() {
          this.cameras.main.setBounds(0, 0, mapWidth, mapHeight);
          this.cameras.main.setZoom(zoom);
          this.add.image(mapWidth / 2, mapHeight / 2, "map")
            .setDisplaySize(mapWidth, mapHeight).setVisible(!expanded)
            .setInteractive()
            .on("pointerdown", (pointer: Phaser.Input.Pointer) => {
              if (dialogueOpen.current) return;
              const point = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
              this.destinationPlace = null;
              this.destinationNPC = null;
              this.navigate(Phaser.Math.Clamp(point.x,35,mapWidth-35),Phaser.Math.Clamp(point.y,50,mapHeight-50));
            });

          if (expanded) {
            const ground = this.add.graphics();
            ground.fillStyle(grass[0]).fillRect(0,0,mapWidth,mapHeight);
            // Deterministic scattered terrain details, independent of the tile grid.
            const noise=(n:number)=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v);};
            for(let i=0;i<480;i++){
              const x=noise(i*3)*mapWidth,y=noise(i*3+1)*mapHeight;
              ground.fillStyle(grass[1+i%3],.24).fillEllipse(x,y,24+noise(i*3+2)*100,12+noise(i+900)*45);
            }
            for(let i=0;i<2200;i++){
              const x=Math.floor(noise(i*5+2000)*mapWidth),y=Math.floor(noise(i*5+2001)*mapHeight);
              ground.fillStyle(season==="winter"?0x91aeb4:grass[3],.55).fillRect(x,y,2,3).fillRect(x+2,y+2,3,2);
              if(i%9===0)ground.fillStyle(season==="winter"?0xf2f8f7:0xb4c18b,.7).fillRect(x+3,y-2,3,2);
            }
            // Curving pixel paths, layered from soft seasonal verge to worn center.
            const paths:{points:number[][];width:number}[]=[
              {points:[[85,755],[300,748],[510,765],[730,742],[1020,752],[1270,760],[1500,738],[1835,755]],width:88},
              {points:[[416,120],[405,270],[438,435],[410,600],[416,750],[416,910],[430,1110]],width:74},
              {points:[[760,120],[745,280],[780,420],[760,578],[765,750]],width:70},
              {points:[[1384,110],[1360,300],[1400,460],[1380,650],[1385,850],[1370,1110]],width:80},
              {points:[[416,975],[640,960],[850,985],[1100,970],[1384,975]],width:76},
              {points:[[416,355],[600,345],[760,365],[1000,350],[1200,370],[1384,355]],width:72},
              {points:[[1020,620],[1020,850]],width:190}
            ];
            for(const layer of [0,1,2]){
              for(const path of paths){
                const color=layer===0?(season==="winter"?0xb3c6c6:grass[3]):layer===1?0xa48e76:season==="winter"?0xc7bba5:0xc9b595;
                const width=path.width+(layer===0?22:layer===1?8:0);
                ground.lineStyle(width,color,layer===0?.85:1);
                ground.beginPath();ground.moveTo(path.points[0][0],path.points[0][1]);
                for(const [x,y] of path.points.slice(1))ground.lineTo(x,y);
                ground.strokePath();
                for(const [x,y] of path.points)ground.fillStyle(color,layer===0?.85:1).fillCircle(x,y,width/2);
              }
            }
            for(const path of paths)for(let k=1;k<path.points.length;k++){
              const [ax,ay]=path.points[k-1],[bx,by]=path.points[k];
              const len=Math.hypot(bx-ax,by-ay);
              for(let j=0;j<len;j+=8){
                const t=j/len,off=(noise(j+ax+by)-.5)*(path.width-12);
                const x=ax+(bx-ax)*t-(by-ay)/len*off,y=ay+(by-ay)*t+(bx-ax)/len*off;
                ground.fillStyle(j%3?0xa99379:0xe0cfb2,.32).fillRect(Math.round(x),Math.round(y),3+Math.floor(noise(j+bx)*6),2);
              }
            }
            // Small ground details keep the village readable without changing collision geometry.
            for (let i=0;i<160;i++) {
              const x=40+(i*173)%1840,y=45+(i*211)%1100;
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(x-ox)<w/2+20&&Math.abs(y-oy)<h/2+20))continue;
              if((x>350&&x<480)||(x>690&&x<830)||(x>1310&&x<1458)||(y>680&&y<830)||(y>910&&y<1040)||(y>290&&y<420))continue;
              ground.fillStyle(0x536e50,0.65).fillRect(x,y,2,5).fillRect(x+4,y-2,2,7);
              ground.fillStyle(0xa5b77b,0.8).fillRect(x+2,y-3,2,3);
              if(i%5===0)ground.fillStyle(0xd6b28b).fillRect(x+7,y+3,4,3);
            }
            // Painted plaza paving, kept below characters and interactive markers.
            for(let y=640;y<820;y+=24)for(let x=920;x<1120;x+=24){
              ground.fillStyle(0xcbb79a).fillRect(x,y,22,22);
              ground.fillStyle(0xe2c9a5).fillRect(x+2,y+2,18,2);
              ground.fillStyle(0xa38b75).fillRect(x+2,y+19,18,2);
            }
            // Decorative flower borders, inset from the existing walking paths.
            for(const [bx,by] of [[500,660],[780,870],[1160,660],[1490,850],[520,440]]){
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(bx-ox)<w/2+65&&Math.abs(by-oy)<h/2+30))continue;
              ground.fillStyle(0x526b50,.45).fillEllipse(bx,by+5,100,25);
              ground.fillStyle(0x8e795e).fillRoundedRect(bx-48,by-12,96,24,5);
              ground.fillStyle(0x536c4c).fillRoundedRect(bx-44,by-8,88,16,4);
              for(let j=0;j<9;j++){const fx=bx-39+j*9,fy=by-3+(j%2)*5;ground.fillStyle(0x90aa68).fillRect(fx,fy,3,8);ground.fillStyle(season==="winter"?0xe1e8dd:season==="autumn"?0xe2a15d:j%2?0xe6a9b0:0xf0d58f).fillRect(fx-3,fy-4,8,5);ground.fillStyle(0xffe7a8).fillRect(fx,fy-3,2,2);}
            }
            // Low garden beds are painted onto the ground, preserving existing walkability.
            for(const [cx,cy] of [[560,570],[650,870],[1250,550],[1550,870],[580,1050],[1150,1050]]){
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(cx-ox)<w/2+75&&Math.abs(cy-oy)<h/2+45))continue;
              ground.fillStyle(grass[3],.65).fillEllipse(cx,cy,124,62);
              ground.fillStyle(0x8b765e,.8).fillEllipse(cx,cy,110,49);
              ground.fillStyle(season==="winter"?0xa7bdba:0x688052).fillEllipse(cx,cy,100,40);
              for(let j=0;j<22;j++){
                const angle=noise(cx+j*3)*Math.PI*2,rad=Math.sqrt(noise(cy+j*3+1));
                const fx=Math.round(cx+Math.cos(angle)*rad*45),fy=Math.round(cy+Math.sin(angle)*rad*16);
                ground.fillStyle(season==="winter"?0x829c98:0x466747).fillRect(fx,fy,2,6).fillRect(fx-3,fy+2,3,2);
                const colors=season==="winter"?[0xe7eeeb,0xc2d8e4]:season==="autumn"?[0xd99a55,0xb76f59]:[0xe7a4b8,0xf2d28d,0xb6a8d7];
                ground.fillStyle(colors[j%colors.length]).fillRect(fx-3,fy-3,8,4).fillRect(fx-1,fy-5,4,8);
                ground.fillStyle(0xf5e0a0).fillRect(fx,fy-2,2,2);
              }
            }
            // Small plaza decorations stay on the ground layer and do not obstruct paths.
            for(const [x,y] of [[880,610],[1160,610],[880,850],[1160,850]]){
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(x-ox)<w/2+28&&Math.abs(y-oy)<h/2+18))continue;
              ground.fillStyle(0x34463c,.25).fillEllipse(x,y+8,48,15);
              ground.fillStyle(0x665049).fillRect(x-19,y-3,5,13).fillRect(x+14,y-3,5,13);
              ground.fillStyle(0x79543e).fillRoundedRect(x-23,y-12,46,15,3);
              ground.fillStyle(0xc69a70).fillRect(x-20,y-10,40,4).fillRect(x-20,y-4,40,4);
              ground.fillStyle(0xe1ba89).fillRect(x-19,y-10,38,1);
              ground.fillStyle(0x674936).fillRect(x-22,y-20,4,18).fillRect(x+18,y-20,4,18);
              ground.fillStyle(0x946648).fillRoundedRect(x-23,y-23,46,11,2);
              ground.fillStyle(0xd4a77b).fillRect(x-20,y-21,40,3).fillRect(x-20,y-16,40,2);
              ground.fillStyle(0x59473f).fillRect(x-19,y-20,2,2).fillRect(x+17,y-20,2,2);
              for(let j=0;j<4;j++)ground.fillStyle(0x936749,.55).fillRect(x-15+j*9,y-8,5,1);

            }
            for(const [x,y] of [[970,605],[1070,605],[970,855],[1070,855]]){
              ground.fillStyle(0x34463c,.2).fillEllipse(x,y+5,24,10);
              ground.fillStyle(0x95634f).fillRoundedRect(x-9,y-5,18,13,3);
              ground.fillStyle(0xc28b68).fillRect(x-11,y-7,22,4);
              for(let j=0;j<5;j++){const fx=x-8+j*4;ground.fillStyle(0x55754b).fillRect(fx,y-15,3,9);ground.fillStyle(season==="winter"?0xe4ece8:j%2?0xe7a4b8:0xf2d28d).fillRect(fx-2,y-17+(j%2)*3,6,5);}
            }
            // Festive pennants and painted welcome signs, purely decorative.
            for(const [x,y] of [[1020,600],[1180,870]]){
              const banner=this.add.graphics().setDepth(y);
              banner.fillStyle(0x4d5140,.18).fillEllipse(x,y+4,130,12);
              for(const side of [-1,1]){
                banner.fillStyle(0x795b46).fillRect(x+side*65-2,y-62,4,62);
                banner.fillStyle(0xc49a69).fillRect(x+side*65-2,y-62,2,58);
                banner.fillStyle(0xe0b77b).fillRect(x+side*65-4,y-65,8,5);
              }
              for(let j=0;j<12;j++){
                const px=x-60+j*10,py=y-59+Math.sin(j/11*Math.PI)*12;
                banner.fillStyle(0x73584b).fillRect(px,py,11,2);
                const colors=[0xd58d9c,0xe8c47c,0x9ab8ae,0xb4a0cc];
                for(let k=0;k<9;k++)banner.fillStyle(colors[j%4]).fillRect(px+Math.floor(k/2),py+2+k,9-k,1);
              }
            }
            for(const [x,y] of [[830,590],[1250,850]]){
              ground.fillStyle(0x34463c,.2).fillEllipse(x,y+5,34,12);
              const sign=this.add.graphics().setDepth(y);
              sign.fillStyle(0x795b46).fillRect(x-3,y-29,6,29);
              sign.fillStyle(0x674b42).fillRoundedRect(x-19,y-42,38,21,3);
              sign.fillStyle(0xd4b18a).fillRoundedRect(x-16,y-39,32,15,2);
              sign.fillStyle(0x9c6c58).fillRect(x-10,y-33,20,3).fillRect(x+5,y-36,3,9);
            }
            // Small irregular clusters of low shrubs, away from building entrances.
            for(const [cx,cy] of [[220,580],[600,490],[1120,475],[1620,590],[1800,1080],[240,1060]]){
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(cx-ox)<w/2+45&&Math.abs(cy-oy)<h/2+25))continue;
              for(let j=0;j<5;j++){
                const x=cx-24+j*12,y=cy+Math.round(noise(cx+j)*10);
                ground.fillStyle(0x405c49,.25).fillEllipse(x+3,y+4,28,12);
                ground.fillStyle(season==="winter"?0x78969a:0x47684c).fillRoundedRect(x-12,y-15,25,22,6);
                ground.fillStyle(season==="winter"?0xcbdedf:0x73915d).fillRoundedRect(x-10,y-16,20,13,5);
                ground.fillStyle(season==="winter"?0xf0f5f4:season==="autumn"?0xc69b60:0x9ab575).fillRect(x-7,y-15,10,4);
              }
            }
            // Flush mosaic in the plaza: purely visual, never blocks movement.
            ground.fillStyle(0x8e8074).fillCircle(1020,730,42);
            ground.fillStyle(0xe1c8a2).fillCircle(1020,730,37);
            ground.fillStyle(0x9aabb0).fillCircle(1020,730,30);
            for(let j=0;j<8;j++){const angle=j*Math.PI/4;ground.fillStyle(0xe9d9b6).fillRect(1017+Math.cos(angle)*21,727+Math.sin(angle)*21,6,6);}
            ground.fillStyle(0xf2d18c).fillRect(1016,714,8,32).fillRect(1004,726,32,8);
            this.streetLights=this.add.graphics().setDepth(3);
            for(const [x,y] of [[340,680],[490,830],[850,680],[1190,830],[1300,420],[1470,680]]){
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(x-ox)<w/2+15&&Math.abs(y-oy)<h/2+15))continue;
              const lamp=this.add.graphics().setDepth(y);
              lamp.fillStyle(0x354638,.28).fillEllipse(x+5,y,24,9);
              lamp.fillStyle(0x574c50).fillRect(x-3,y-37,6,37).fillRect(x-8,y-3,16,4);
              lamp.fillStyle(0x59474d).fillRect(x-9,y-49,18,15);
              lamp.fillStyle(0xe6bd80).fillRect(x-6,y-46,12,10);
              lamp.fillStyle(0x775e57).fillRect(x-10,y-51,20,4).fillRect(x-2,y-46,3,10);
              lamp.fillStyle(0xb38c65).fillRect(x-2,y-32,2,27).fillRect(x-7,y-50,14,2);
              lamp.fillStyle(0x493e47).fillRect(x-7,y-55,14,4).fillRect(x-3,y-58,6,4);
              lamp.fillStyle(0xffe4aa).fillRect(x-5,y-44,3,6);
              lamp.fillStyle(0x94755e).fillRect(x-6,y-6,12,3);

            }
            this.windowLights=this.add.graphics().setDepth(1900);
            const house=(x:number,y:number,w:number,h:number,roof:number)=>{
              const g=this.add.graphics().setDepth(y+h/2);
              const l=x-w/2,t=y-h/2,b=y+h/2;
              g.fillStyle(0x354638,0.32).fillEllipse(x+12,b-2,w+30,36);
              g.fillStyle(0x654b46).fillRect(l,t,w,h);
              g.fillStyle(0xe4c29b).fillRect(l+5,t+8,w-10,h-14);
              for(let yy=t+65;yy<b-8;yy+=14)g.fillStyle(0xb18a69,0.45).fillRect(l+6,yy,w-12,2);
              g.fillStyle(0x88644f).fillRect(l+5,b-15,w-10,9);
              g.fillStyle(0x493849).fillRect(l-10,t-23,w+20,Math.floor(h*.49)+10);
              g.fillStyle(roof).fillRect(l-8,t-26,w+16,Math.floor(h*.49));
              for(let yy=t-24;yy<t+h*.49-26;yy+=12){
                for(let xx=l-6;xx<l+w+4;xx+=18){
                  g.fillStyle(0x000000,0.13).fillRect(xx,yy+9,16,2);
                  g.fillStyle(0xffffff,0.12).fillRect(xx+2,yy+1,13,2);
                }
              }
              g.fillStyle(0x493849).fillRect(l-10,t+h*.49-25,w+20,7);
              g.fillStyle(0x9a705a).fillRect(l+w*.72,t-44,23,35);
              g.fillStyle(0x684e4b).fillRect(l+w*.72-3,t-46,29,7);
              g.fillStyle(0x674b49).fillRect(x-24,b-64,48,58);
              g.fillStyle(0x987253).fillRect(x-19,b-59,38,52);
              for(let xx=x-15;xx<x+18;xx+=10)g.fillStyle(0x76543e).fillRect(xx,b-57,2,48);
              g.fillStyle(0xe4c27d).fillRect(x+12,b-34,5,5);
              g.fillStyle(0xb5a18a).fillRect(x-28,b-6,56,6);
              for(const side of [-1,1]){
                const wx=x+side*w*.3-19;
                g.fillStyle(0x775d59).fillRect(wx,y+5,38,32);
                g.fillStyle(0xf6db9e).fillRect(wx+4,y+9,30,24);
                g.fillStyle(0xffefbd).fillRect(wx+6,y+11,11,9);
                g.fillStyle(0x775d59).fillRect(wx+17,y+9,4,24).fillRect(wx+4,y+19,30,3);
                g.fillStyle(0x91684e).fillRect(wx-3,y+36,44,9);
                g.fillStyle(0x52764b).fillRect(wx,y+32,38,6);
                for(let i=0;i<5;i++)g.fillStyle(i%2?0xe9b1a3:0xf4d38b).fillRect(wx+3+i*7,y+29,5,5);
              }
            };
            // Foundation shadows and entrance paving share the sprite foot anchors.
            for(const [x,y,w] of [[416,910,200],[760,578,224],[950,278,220],[1700,850,200],[580,260,170],[1220,560,170],[1580,380,190]]){
              ground.fillStyle(0x34463c,.18).fillEllipse(x+9,y-9,w+22,37);
              ground.fillStyle(0x34463c,.14).fillEllipse(x+5,y-5,w-12,22);
              ground.fillStyle(0x9a856f).fillRoundedRect(x-27,y-2,54,32,5);
              ground.fillStyle(0xd0bba0).fillRoundedRect(x-23,y+1,46,26,4);
              for(let j=0;j<3;j++)ground.fillStyle(0xaa947c,.65).fillRect(x-20,y+7+j*7,40,2);
              for(const side of [-1,1]){
                const bx=x+side*(w/2-12),by=y+3;
                ground.fillStyle(grass[3],.65).fillEllipse(bx,by,32,16);
                for(let j=0;j<5;j++){
                  const fx=bx-10+j*5,fy=by-4+(j%2)*3;
                  ground.fillStyle(season==="winter"?0x9db4af:0x58754d).fillRect(fx,fy,3,6);
                  ground.fillStyle(season==="winter"?0xe9efeb:j%2?0xe6a9b0:0xf0d58f).fillRect(fx-2,fy-3,6,4);
                }
              }
            }
            if (this.textures.exists("village-house-rose")) { const sprite = this.add.image(416,910,"village-house-rose").setOrigin(0.5,1).setDepth(910); sprite.setScale(200/sprite.width); } else { house(416,838,200,144,0xa86a72); }
            if (this.textures.exists("village-bakery")) { const sprite = this.add.image(760,578,"village-bakery").setOrigin(0.5,1).setDepth(578); sprite.setScale(224/sprite.width); } else { house(760,506,224,144,0xb77954); }
            if (this.textures.exists("village-house-purple")) { const sprite = this.add.image(950,278,"village-house-purple").setOrigin(0.5,1).setDepth(278); sprite.setScale(220/sprite.width); } else { house(950,210,220,136,0x75658d); }
            if (this.textures.exists("village-gift-shop")) { const sprite = this.add.image(1700,850,"village-gift-shop").setOrigin(0.5,1).setDepth(850); sprite.setScale(200/sprite.width); } else { house(1700,780,200,140,0x8a665e); }
            for (const [key,x,y,w] of [["library",580,260,170],["flower-shop",1220,560,170],["town-hall",1580,380,190]] as const) {
              if (this.textures.exists("village-"+key)) {
                const sprite=this.add.image(x,y,"village-"+key).setOrigin(0.5,1).setDepth(y);
                sprite.setScale(w/sprite.width);
                obstacles.push([x,y-45,w-24,78]);
              }
            }
            ground.fillStyle(0x4b777e).fillRoundedRect(333,372,210,120,24);
            ground.fillStyle(0x78a5a5).fillRoundedRect(345,384,186,96,18);
            ground.fillStyle(0x3e666b).fillRoundedRect(351,390,174,84,15);
            ground.fillStyle(0x78a5a5).fillRoundedRect(354,393,168,78,13);
            for(const [x,y] of [[375,420],[493,443],[460,402]]){ground.fillStyle(0x527d50).fillEllipse(x,y,18,12);ground.fillStyle(0x92b476).fillEllipse(x-2,y-2,13,8);ground.fillStyle(0xe7b4bf).fillCircle(x+2,y-4,4);}
            ground.fillStyle(0x76563f).fillRect(406,470,64,69);
            ground.fillStyle(0xb68b61).fillRect(410,474,56,65);
            for(let y=477;y<538;y+=9){ground.fillStyle(0x8b674b).fillRect(410,y,56,2);ground.fillStyle(0xd2ad7b).fillRect(414,y+2,48,2);}
            for(const x of [409,462])for(const y of [477,530])ground.fillStyle(0x654c3d).fillRect(x,y-8,7,13);
            this.waterArt=this.add.graphics().setDepth(2);
            const fountain=this.add.graphics().setDepth(677);
            fountain.fillStyle(0x34463c,.28).fillEllipse(1026,671,100,30);
            fountain.fillStyle(0x665b65).fillEllipse(1020,657,94,57);
            fountain.fillStyle(0x93838a).fillEllipse(1020,652,94,55);
            fountain.fillStyle(0xd6c4ad).fillEllipse(1020,645,94,48);
            fountain.fillStyle(0x6e6875).fillEllipse(1020,645,78,37);
            fountain.fillStyle(0x477e8b).fillEllipse(1020,644,73,33);
            fountain.fillStyle(0x77b7b8).fillEllipse(1020,642,65,25);
            for(let j=0;j<9;j++){
              const x=980+j*10,y=660+Math.round(Math.sin(j/8*Math.PI)*9);
              fountain.fillStyle(0xb7a6a0).fillRect(x,y,8,7);
              fountain.fillStyle(0xe1cdb5).fillRect(x,y,8,2);
            }
            fountain.fillStyle(0x756c77).fillEllipse(1020,644,28,12);
            fountain.fillStyle(0xb4a4a1).fillRect(1014,609,12,34);
            fountain.fillStyle(0xe1cdb5).fillRect(1014,609,4,31);
            fountain.fillStyle(0x8e7f88).fillEllipse(1020,611,36,17);
            fountain.fillStyle(0xd6c4ad).fillEllipse(1020,606,36,15);
            fountain.fillStyle(0x5596a3).fillEllipse(1020,606,27,9);
            fountain.fillStyle(0xd9c6ae).fillRect(1017,592,6,13);
            fountain.fillStyle(0xf0ddbc).fillRect(1015,590,10,5);
            this.fountainWater=this.add.graphics().setDepth(678);
            this.ambientArt=this.add.graphics().setDepth(1950);
            // Decorative vegetation uses the same foot-depth convention as actors.
            for (const [x,y] of [[100,180],[180,310],[100,570],[170,920],[650,1050],[1150,1000],[1580,1040],[1810,950],[1810,240],[1550,180],[1200,120],[620,130]]) {
              // Layered seasonal ground cover beneath each tree canopy.
              ground.fillStyle(0x354638,.18).fillEllipse(x+7,y+2,92,32);
              ground.fillStyle(season==="winter"?0xe3ecec:grass[3],.85).fillEllipse(x,y+1,76,27);
              for(let j=0;j<12;j++){
                const angle=j*Math.PI/6,px=Math.round(x+Math.cos(angle)*(29+noise(x+j)*12)),py=Math.round(y+Math.sin(angle)*12);
                if(season==="winter"){
                  ground.fillStyle(0x9fb9c2,.65).fillRect(px-4,py+2,9,3);
                  ground.fillStyle(0xf0f5f4).fillRect(px-3,py-1,7,4).fillRect(px-1,py-3,4,3);
                }else{
                  ground.fillStyle(0x4f704e,.8).fillRect(px,py-4,2,6).fillRect(px-3,py-2,3,2);
                  ground.fillStyle(season==="autumn"?0xc58b55:0xa9bf7c).fillRect(px+2,py,4,3);
                }
              }
              const treeKey = "village-" + (x % 3 === 0 ? (season === "winter" ? "pine-snow" : "pine") : "tree-" + season);
              if(this.textures.exists(treeKey)){ const sprite=this.add.image(x,y,treeKey).setOrigin(0.5,1).setDepth(y); sprite.setScale(86/sprite.width); obstacles.push([x,y-10,28,24]); continue; }
              const tree=this.add.graphics().setDepth(y);
              tree.fillStyle(0x435846,0.35).fillEllipse(x,y-3,76,24);
              tree.fillStyle(0x745344).fillRect(x-9,y-60,18,60);
              tree.fillStyle(0x365b48).fillRoundedRect(x-43,y-118,86,82,18);
              tree.fillStyle(0x527d50).fillRoundedRect(x-34,y-124,68,70,16);
              tree.fillStyle(0x71975a).fillRoundedRect(x-24,y-116,40,35,10);
              for(const [ox,oy,rr] of [[-25,-88,17],[22,-83,19],[-13,-111,16],[16,-108,15],[0,-73,19]]){tree.fillStyle(0x42694a).fillCircle(x+ox,y+oy,rr);tree.fillStyle(0x648b55).fillCircle(x+ox-3,y+oy-4,rr-3);tree.fillStyle(0x8ca66a).fillRect(x+ox-8,y+oy-10,9,4);}
              tree.fillStyle(0xa17b54).fillRect(x-5,y-45,4,39);
              obstacles.push([x,y-10,28,24]);
            }
            for(let i=0;i<85;i++){
              const x=50+(i*137)%1820,y=50+(i*193)%1100;
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(x-ox)<w/2+12&&Math.abs(y-oy)<h/2+12))continue;
              if((x>350&&x<480)||(x>690&&x<830)||(x>1310&&x<1458)||(y>680&&y<830)||(y>910&&y<1040)||(y>290&&y<420))continue;
              ground.fillStyle(0x4f7950).fillRect(x,y,3,9);
              ground.fillStyle(i%2?0xe7b7a3:0xf2d28e).fillRect(x-3,y-4,9,6).fillRect(x,y-7,3,12);
              ground.fillStyle(0xf8e6b2).fillRect(x,y-3,3,3);
              ground.fillStyle(0x527a4b).fillRect(x-4,y+3,4,2).fillRect(x+3,y+5,4,2);
            }
            const hit=this.add.zone(mapWidth/2,mapHeight/2,mapWidth,mapHeight).setDepth(1).setInteractive();
            hit.on("pointerdown",(pointer:Phaser.Input.Pointer)=>{
              if(dialogueOpen.current)return;
              const p=this.cameras.main.getWorldPoint(pointer.x,pointer.y);
              this.destinationPlace=null;
              this.destinationNPC=null;
              this.navigate(Phaser.Math.Clamp(p.x,35,mapWidth-35),Phaser.Math.Clamp(p.y,50,mapHeight-50));
            });
          }

          if (world === "town" && room !== "town") {
            const forest = room === "forest";
            this.add.rectangle(480, 300, 960, 600, 0x171626);
            this.add.rectangle(480, 300, 900, 520, forest ? 0x243e38 : 0x513840).setStrokeStyle(8, forest ? 0x688259 : 0xa07067);
            const floor = this.add.graphics();
            for (let row = 0; row < 15; row++) {
              for (let column = 0; column < 27; column++) {
                if ((row + column) % 2 === 0) {
                  floor.fillStyle(forest ? 0x2e4c3f : 0x60434a, 0.7);
                  floor.fillRect(48 + column * 32, 61 + row * 32, 32, 32);
                }
              }
            }
            if(room==="farm"){
              floor.fillStyle(0x8da76e).fillRect(0,0,960,600);
              floor.fillStyle(0xd4bc8d).fillRect(440,100,80,500).fillRect(170,300,650,65);
              for(let i=0;i<4;i++){floor.fillStyle(0x8c644c).fillRect(110+i*65,170,48,115);for(let j=0;j<4;j++)floor.fillStyle(0xb28a62).fillRect(115+i*65,180+j*25,38,3);}
              floor.fillStyle(0xb98569).fillRect(670,165,140,90);floor.fillStyle(0x875b58).fillTriangle(650,170,740,100,830,170);
              floor.fillStyle(0x765344).fillRect(725,215,30,40);
              for(let y=180;y<250;y+=12)floor.fillStyle(0x986d58,.6).fillRect(675,y,130,2);
              floor.fillStyle(0xe4c19a).fillRect(690,190,24,23).fillRect(765,190,24,23);
              for(const x of [702,777])floor.fillStyle(0x765344).fillRect(x,190,2,23).fillRect(x-12,200,24,2);
              for(const [x,y] of [[75,95],[200,95],[335,95],[865,115],[875,465]]){
                floor.fillStyle(0x52744b,.3).fillEllipse(x+6,y+5,64,20);
                floor.fillStyle(0x806048).fillRect(x-5,y-30,10,34);
                floor.fillStyle(0x577d50).fillRoundedRect(x-28,y-65,56,43,10);
                floor.fillStyle(0x85a45d).fillRoundedRect(x-23,y-67,44,30,8);
                for(let j=0;j<4;j++)floor.fillStyle(0xc97764).fillRect(x-17+j*10,y-48+(j%2)*9,5,5);
              }
              for(let i=0;i<4;i++){const x=110+i*65;floor.lineStyle(3,0x70513d).strokeRect(x,170,48,115);}
              this.cropArt=this.add.graphics().setDepth(3);

              floor.fillStyle(0xf4e2bd).fillEllipse(730,310,22,15);floor.fillStyle(0xf4e2bd).fillCircle(740,302,8);floor.fillStyle(0xd5a15a).fillRect(746,302,5,3);
            }
            if(room==="forgotten"){
              floor.fillStyle(0x515e58).fillRect(0,0,960,600);
              floor.fillStyle(0x999080).fillRect(440,150,80,450).fillRect(130,310,700,75);
              for(let i=0;i<100;i++){const x=20+(i*137)%920,y=20+(i*83)%560;floor.fillStyle(0x748575,.45).fillRect(x,y,4,3);}
              for(let y=160;y<590;y+=22)for(let x=445;x<510;x+=22){floor.fillStyle(0x77766f).fillRoundedRect(x,y,19,18,2);floor.fillStyle(0xb0a396,.5).fillRect(x+2,y+2,14,2);}
              for(const x of [180,780]){
                floor.fillStyle(0x303d39,.45).fillEllipse(x+10,200,200,35);
                floor.fillStyle(0x655a60).fillRect(x-85,100,170,100);
                floor.fillStyle(0x8d7e79).fillRect(x-79,110,158,83);
                for(let y=115;y<190;y+=15)floor.fillStyle(0x655a60,.5).fillRect(x-79,y,158,2);
                floor.fillStyle(0x403d49).fillTriangle(x-100,110,x,45,x+100,110);
                for(let y=65;y<105;y+=10){const w=(y-45)*1.4;floor.fillStyle(0x61566a).fillRect(x-w,y,w*2,3);}
                floor.fillStyle(0x292d39).fillRect(x-15,155,30,45);
                for(const side of [-1,1]){const wx=x+side*48;floor.fillStyle(0x514b58).fillRect(wx-13,123,26,32);floor.fillStyle(0xb9a18a).fillRect(wx-10,126,20,26);floor.fillStyle(0x655a60).fillRect(wx-1,126,3,26).fillRect(wx-10,138,20,3);}
                for(let j=0;j<12;j++){const vx=x-79+(j%3)*6,vy=190-j*5;floor.fillStyle(j%2?0x6d896c:0x91a17a).fillRect(vx,vy,8,5);}
              }
              for(let i=0;i<9;i++){const mist=this.add.ellipse(60+(i*137)%840,235+(i*73)%300,100,18,0xc2d2d1,.09).setDepth(2);this.tweens.add({targets:mist,x:mist.x+35,alpha:.18,duration:3500+i*170,yoyo:true,repeat:-1});}
              for(let i=0;i<12;i++){const mote=this.add.rectangle(30+(i*151)%900,45+(i*79)%510,2,2,0xe3d7b6,.5).setDepth(3);this.tweens.add({targets:mote,y:mote.y-9,alpha:.12,duration:1800+i*100,yoyo:true,repeat:-1});}

              floor.fillStyle(0x8a685b).fillRect(165,320,30,20);floor.fillStyle(0xd3b88c).fillRect(169,323,22,14);
              floor.fillStyle(0x6c5b4c).fillCircle(750,340,16);floor.fillStyle(0xc8c0a5).fillCircle(750,340,12);floor.lineStyle(2,0x4d4950).lineBetween(750,340,750,331);
              floor.fillStyle(0xc6d9db,.25).fillCircle(480,160,32);floor.fillStyle(0xd6e2df,.85).fillRoundedRect(466,140,28,38,12);floor.fillStyle(0x515e68).fillRect(473,151,3,4).fillRect(484,151,3,4);
            }
            if(room==="mushroom"){
              floor.fillStyle(0x354b43).fillRect(0,0,960,600);
              floor.fillStyle(0x82765c).fillRect(445,165,70,435).fillRect(170,310,620,65);
              for(let i=0;i<24;i++){const x=55+(i*137)%850,y=65+(i*79)%220;floor.fillStyle(0xcdb69b).fillRect(x-5,y,10,25);floor.fillStyle([0xb47798,0xa58bbd,0xd39b76][i%3]).fillEllipse(x,y,44,25);floor.fillStyle(0xf2d9bd).fillRect(x-8,y-6,5,4);}
              floor.fillStyle(0x647b69,.7).fillEllipse(480,180,124,76);
              floor.lineStyle(3,0xa5c8ad,.7).strokeEllipse(480,180,104,62);
              for(let i=0;i<12;i++){const a=i*Math.PI/6;floor.fillStyle(0xe3c8a0).fillCircle(480+Math.cos(a)*48,180+Math.sin(a)*28,5);}
              for(const [x,y] of [[75,110],[190,225],[800,120],[875,240],[100,475],[840,490]]){
                floor.fillStyle(0x203d37,.5).fillEllipse(x+5,y+12,90,26);
                floor.fillStyle(0x9b8c83).fillRect(x-10,y-30,20,45);
                floor.fillStyle(0xdac3aa).fillRect(x-6,y-30,8,43);
                floor.fillStyle(0x785c88).fillEllipse(x,y-32,86,44);
                floor.fillStyle(0xb68bb3).fillEllipse(x,y-40,78,36);
                for(let j=0;j<5;j++)floor.fillStyle(0xf0d5bd).fillRect(x-26+j*12,y-45+(j%2)*8,6,5);
                const glow=this.add.circle(x,y-30,30,0xd4a7e5,.09).setDepth(2);
                this.tweens.add({targets:glow,alpha:.25,duration:1900+x,yoyo:true,repeat:-1});
              }
              for(let i=0;i<18;i++){const mote=this.add.rectangle(40+(i*137)%880,50+(i*79)%490,3,3,i%2?0xbce8c6:0xe5c0f3,.6).setDepth(3);this.tweens.add({targets:mote,y:mote.y-14,alpha:.1,duration:1400+i*130,yoyo:true,repeat:-1});}

            }
            if(room==="mountain"){
              floor.fillStyle(0x777b83).fillRect(0,0,960,600);
              floor.fillStyle(0x9c9386).fillRect(430,100,100,500).fillRect(150,315,660,80);
              for(let i=0;i<70;i++)floor.fillStyle(0x565d68,.5).fillRect(20+(i*137)%920,30+(i*83)%540,12,6);
              for(const [x,y,c] of [[180,340,0x8bd5e5],[750,350,0xb99be4]]){floor.fillStyle(c).fillTriangle(x-12,y,x,y-35,x+12,y);floor.fillStyle(0xf0e9fa,.7).fillTriangle(x-5,y-5,x,y-30,x+2,y-5);}
              for(const [x,y] of [[75,105],[210,145],[330,65],[620,70],[790,125],[885,240],[90,470],[825,500]]){
                floor.fillStyle(0x454957,.4).fillEllipse(x+8,y+10,94,30);
                floor.fillStyle(0x515767).fillPoints([new Phaser.Math.Vector2(x-42,y+8),new Phaser.Math.Vector2(x-34,y-26),new Phaser.Math.Vector2(x-9,y-43),new Phaser.Math.Vector2(x+25,y-35),new Phaser.Math.Vector2(x+42,y+8)],true);
                floor.fillStyle(0x9397a3).fillPoints([new Phaser.Math.Vector2(x-34,y-26),new Phaser.Math.Vector2(x-9,y-43),new Phaser.Math.Vector2(x+25,y-35),new Phaser.Math.Vector2(x+4,y-18)],true);
                floor.fillStyle(0x6e7484).fillTriangle(x-34,y-26,x+4,y-18,x-15,y+8);
                for(let j=0;j<3;j++){const cx=x-15+j*13,cy=y+8;floor.fillStyle(j%2?0xb99be4:0x8bd5e5).fillTriangle(cx-5,cy,cx,cy-15-j*3,cx+5,cy);floor.fillStyle(0xe4e8f4,.65).fillRect(cx,cy-9,2,7);}
              }
              floor.fillStyle(0x464858).fillRect(420,75,120,58);
              floor.fillStyle(0x8e8b9c).fillRect(428,80,104,46);
              floor.fillStyle(0xc5b6c8).fillRect(436,84,88,6);
              floor.fillStyle(0x59566e).fillRect(447,92,66,30);
              floor.fillStyle(0xe0c68d).fillRect(470,90,20,30);
              for(const x of [439,521]){floor.fillStyle(0xaaa4bb).fillRect(x-5,68,10,55);floor.fillStyle(0xd6c9df).fillRect(x-8,65,16,5);}
              for(const [x,y,c] of [[180,325,0x8bd5e5],[750,335,0xb99be4],[480,104,0xf0d18f]]){
                const glow=this.add.circle(x,y,23,c,.12).setDepth(2);
                this.tweens.add({targets:glow,alpha:.32,scale:1.25,duration:1800+x,yoyo:true,repeat:-1,ease:"Sine.inOut"});
              }
              for(let i=0;i<12;i++){const spark=this.add.rectangle(35+(i*151)%890,45+(i*73)%500,2,2,0xd7d8ff,.5).setDepth(3);this.tweens.add({targets:spark,y:spark.y-10,alpha:.1,duration:1500+i*140,yoyo:true,repeat:-1});}

            }
            if(room==="beach"){
              floor.fillStyle(0xe6ca97).fillRect(0,0,960,600);
              floor.fillStyle(0x558f9e).fillRect(0,0,960,205);
              for(let y=0;y<180;y+=12)floor.fillStyle(y<72?0x40798e:y<132?0x609da8:0x81b9ba).fillRect(0,y,960,12);
              for(let i=0;i<100;i++){const x=(i*137)%950,y=12+(i*47)%160;floor.fillStyle(0xb5ded4,.32).fillRect(x,y,8+(i%5)*4,2);}
              for(let x=0;x<960;x+=24){floor.fillStyle(0xa8d4cc).fillRect(x,190+(x%48)/6,24,18);floor.fillStyle(0xf8e9ce).fillRect(x,208+(x%48)/6,24,4);}
              for(let i=0;i<24;i++){const wave=this.add.rectangle(20+i*41,198+(i%3)*4,26,3,0xf8f0d7,.65).setDepth(2);this.tweens.add({targets:wave,y:wave.y+10,alpha:.15,duration:1400+(i%4)*180,yoyo:true,repeat:-1,ease:"Sine.inOut"});}
              for(const [x,y] of [[65,275],[890,290],[95,480],[865,490]]){floor.fillStyle(0x9c9a84,.35).fillEllipse(x+5,y+7,46,16);floor.fillStyle(0x9d9b92).fillRect(x-17,y-9,34,15);floor.fillStyle(0xc4c1a9).fillRect(x-12,y-13,24,8);for(let j=0;j<4;j++)floor.fillStyle(0x8d9b69).fillRect(x-24+j*5,y-8-j%2*4,3,12);}
              for(let i=0;i<12;i++){const glint=this.add.rectangle(35+(i*151)%880,20+(i*53)%150,8,2,0xe6f4df,.3).setDepth(2);this.tweens.add({targets:glint,alpha:.8,duration:900+i*95,yoyo:true,repeat:-1});}
              for(let i=0;i<65;i++)floor.fillStyle(0xc6a978,.6).fillRect(30+(i*137)%900,240+(i*83)%330,3,2);
              for(const [x,y] of [[180,340],[730,300],[820,440]]){floor.fillStyle(0xb97f83).fillRect(x-8,y-6,16,9);floor.fillStyle(0xf5d8c2).fillRect(x-5,y-9,10,8);}
              floor.fillStyle(0x6d9e91).fillRoundedRect(473,251,14,24,4);floor.fillStyle(0xd5b18a).fillRect(477,246,6,6);
            }
            if (forest) {
              floor.fillStyle(0x52735b).fillRect(0,0,960,600);
              for(let y=0;y<600;y+=24)for(let x=0;x<960;x+=24){
                floor.fillStyle([0x52735b,0x58795e,0x4e6e56,0x607e61][((x*13+y*7)/24)%4|0]).fillRect(x,y,24,24);
                if((x+y)%5===0)floor.fillStyle(0x91a77a,.5).fillRect(x+5,y+8,2,5).fillRect(x+9,y+11,3,2);
              }
              floor.fillStyle(0x8b7553);
              floor.fillRect(444, 170, 72, 372);
              floor.fillRect(444, 154, 272, 68);
              floor.fillRect(700,90,150,55);
              floor.fillStyle(0x426b56).fillEllipse(820,95,120,80);
              floor.fillStyle(0x84684c).fillRect(813,63,14,44);
              floor.fillStyle(0x86aa78).fillCircle(820,58,30);
              for(let i=0;i<7;i++)floor.fillStyle(0xf2d69a).fillCircle(790+i*10,58+(i%3)*12,3);
              for(let i=0;i<85;i++){const x=448+(i*17)%62,y=175+(i*29)%360;floor.fillStyle(0xb59b70,.6).fillRect(x,y,3+(i%3),2);}
              for(const [x,y] of [[70,90],[140,125],[300,80],[580,65],[900,75],[85,360],[890,350],[105,540],[850,540]]){
                floor.fillStyle(0x344f43,.4).fillEllipse(x+8,y+8,74,24);
                floor.fillStyle(0x735b49).fillRect(x-6,y-35,12,42);
                floor.fillStyle(0x355d4d).fillRoundedRect(x-34,y-74,68,49,10);
                floor.fillStyle(0x527c5d).fillRoundedRect(x-29,y-81,58,42,9);
                floor.fillStyle(0x78976b).fillRoundedRect(x-22,y-78,32,15,5);
              }
              for(const [x,y] of [[160,300],[350,240],[570,430],[740,340],[810,470]]){
                for(let j=0;j<3;j++){const xx=x+j*10,yy=y+(j%2)*5;floor.fillStyle(0xe1c9a4).fillRect(xx,yy,3,7);floor.fillStyle(0xb77e9a).fillRect(xx-4,yy-4,11,5);floor.fillStyle(0xf3d9bc).fillRect(xx,yy-3,2,2);}
                const glow=this.add.circle(x+10,y,12,0xe8b6d9,.09).setDepth(2);this.tweens.add({targets:glow,alpha:.35,duration:1800+x,yoyo:true,repeat:-1});
              }
              for(let i=0;i<14;i++){const mote=this.add.rectangle(35+(i*137)%890,35+(i*79)%530,2,2,0xffe8a6,.5).setDepth(3);this.tweens.add({targets:mote,y:mote.y-12,alpha:.15,duration:1800+i*110,yoyo:true,repeat:-1});}

            }
            if (room === "market") {
              floor.fillStyle(0xc29b77).fillRect(55,65,850,465);
              for(let y=70;y<530;y+=24) floor.fillStyle(0x9b775e,0.35).fillRect(55,y,850,2);
              floor.fillStyle(0x8c647a).fillRect(390,290,180,170);
              floor.lineStyle(4,0xe5c29a).strokeRect(400,300,160,150);
              floor.fillStyle(0x79513d).fillRoundedRect(432,310,96,40,8);
              for(const x of [452,500]) { floor.fillStyle(0xf3e0bd).fillCircle(x,330,9); floor.fillStyle(0x80513d).fillCircle(x,330,5); }
              for(let i=0;i<5;i++){
                const x=145+i*36;
                floor.fillStyle([0xd69a9c,0x8baab0,0xe1bd75][i%3]).fillRect(x,110,28,32);
                floor.fillStyle(0xf8e2bc).fillRect(x+12,110,4,32).fillRect(x,122,28,4);
                const fx=665+i*36;
                floor.fillStyle(0x956b55).fillRect(fx,124,22,20);
                floor.fillStyle(0x527b4e).fillRect(fx+9,99,4,25);
                floor.fillStyle([0xe4a3ae,0xe7c36c,0xa98bbd][i%3]).fillCircle(fx+11,99,10);
              }
            }
            if (room === "magic") {
              floor.fillStyle(0x423653).fillRect(55,65,850,465);
              floor.fillStyle(0x715378).fillRect(335,325,290,135);
              floor.lineStyle(4,0xbfa075).strokeRect(343,333,274,119);
              for (const x of [110,730]) {
                floor.fillStyle(0x79584d).fillRect(x,80,120,90);
                for(let i=0;i<6;i++){
                  floor.fillStyle([0xa5b78a,0xd9a1bd,0x8ca5ce][i%3]).fillRect(x+8+i*18,100,12,24);
                  floor.fillStyle(0xd8bc87).fillRect(x+11+i*18,94,6,6);
                }
              }
              const cauldron=this.add.graphics().setDepth(263);
              cauldron.fillStyle(0x262332).fillEllipse(480,237,100,65);
              cauldron.fillStyle(0x837a92).fillEllipse(480,214,104,32);
              cauldron.fillStyle(0x8cba8b).fillEllipse(480,214,87,22);
              for(let i=0;i<5;i++) cauldron.fillStyle(0xc4e6a1,0.7).fillCircle(450+i*14,195-(i%3)*13,5);
            }
            if(room==="market"){
              const gifts=this.add.graphics().setDepth(375);
              gifts.fillStyle(0x684a3b).fillRoundedRect(140,325,100,50,4);
              gifts.fillStyle(0xcba17a).fillRect(144,329,92,30);
              for(let j=0;j<3;j++){
                const x=150+j*29;
                gifts.fillStyle([0xc8879e,0x87aaa1,0xc6a0d6][j]).fillRect(x,331,24,24);
                gifts.fillStyle(0xf4d49c).fillRect(x+10,331,4,24).fillRect(x,340,24,4);
                gifts.fillEllipse(x+8,330,9,5).fillEllipse(x+16,330,9,5);
              }
              const clothing=this.add.graphics().setDepth(364);
              clothing.fillStyle(0x765441).fillRect(730,288,5,76).fillRect(825,288,5,76).fillRect(730,288,100,5);
              for(let j=0;j<3;j++){
                const x=748+j*28;
                clothing.lineStyle(2,0xd5b48a).lineBetween(x,293,x,303);
                clothing.fillStyle([0xc48fa5,0x92b6a8,0x9a9dc8][j]).fillTriangle(x-13,308,x+13,308,x,300).fillRoundedRect(x-9,307,18,30,3);
              }
              clothing.fillStyle(0x9b7657).fillRect(730,355,100,9);
              const cafe=this.add.graphics().setDepth(480);
              cafe.fillStyle(0x59433c,.25).fillEllipse(330,480,78,14);
              cafe.fillStyle(0x79543e).fillRect(326,451,8,27);
              cafe.fillStyle(0xd5ad83).fillEllipse(330,449,70,39);
              cafe.fillStyle(0xf0dcc1).fillEllipse(316,449,18,12);
              cafe.fillStyle(0xb77b4c).fillEllipse(316,447,12,8);
              cafe.fillStyle(0xf3dfc3).fillRoundedRect(338,438,12,14,3);
              cafe.fillStyle(0x79543e).fillEllipse(344,440,9,5);

              for(const x of [320,640]){
                floor.fillStyle(0x65483a).fillRect(x-48,78,96,49);
                floor.fillStyle(0xb58b61).fillRect(x-44,82,88,41);
                for(let j=0;j<3;j++){
                  const px=x-29+j*29;
                  floor.fillStyle(0x78533c).fillRect(px-13,89,26,29);
                  floor.fillStyle(0xc59b6d).fillRect(px-11,112,22,5);
                  for(let k=0;k<6;k++){
                    const fx=px-7+(k%3)*7,fy=96+Math.floor(k/3)*8;
                    floor.fillStyle([0xb9574e,0xe4a455,0x74935b][j]).fillCircle(fx,fy,4);
                    floor.fillStyle(0x56754a).fillRect(fx,fy-5,2,3);
                    floor.fillStyle(0xf5d5a1,.55).fillRect(fx-2,fy-2,2,2);
                  }
                }
              }
              for(const x of [110,850]){
                floor.fillStyle(0x65483a,.22).fillEllipse(x,465,44,14);
                floor.fillStyle(0x9e744e).fillRoundedRect(x-18,442,36,22,5);
                floor.fillStyle(0xd6b07a).fillRect(x-19,441,38,4);
                for(let j=0;j<5;j++)floor.fillStyle(0x78563d).fillRect(x-14+j*7,448,2,13);
                for(let j=0;j<4;j++)floor.fillStyle(0x9ab76c).fillEllipse(x-12+j*8,437,12,15);
              }
            }
            if(room==="magic"){
              const altar=this.add.graphics().setDepth(414);
              altar.fillStyle(0x382b43,.3).fillEllipse(235,414,108,16);
              altar.fillStyle(0x59405c).fillRoundedRect(185,366,100,48,4);
              altar.fillStyle(0x9b7898).fillRect(190,370,90,30);
              altar.fillStyle(0xe8d6ae).fillRect(198,375,16,19).fillRect(215,375,16,19);
              altar.fillStyle(0x73566d).fillRect(214,375,2,19);
              for(let j=0;j<4;j++)altar.fillStyle(0xa28a79).fillRect(201,378+j*4,10,1).fillRect(218,378+j*4,10,1);
              for(const x of [244,270]){
                altar.fillStyle(0xe9d3aa).fillRect(x-3,378,6,16);
                const flame=this.add.circle(x,374,3,0xffd48c).setDepth(415);
                this.tweens.add({targets:flame,alpha:.45,scale:.7,duration:430,yoyo:true,repeat:-1});
              }
              const ingredients=this.add.graphics().setDepth(482);
              ingredients.fillStyle(0x59405c).fillRoundedRect(707,438,96,44,4);
              ingredients.fillStyle(0x967695).fillRect(712,442,86,29);
              for(let j=0;j<4;j++){
                const x=721+j*22;
                ingredients.fillStyle(0x47394f).fillRoundedRect(x-7,446,14,20,3);
                ingredients.fillStyle([0x9cceac,0xc2a0d9,0xd9ad79,0x8fbccf][j]).fillRect(x-5,452,10,12);
                ingredients.fillStyle(0xc9a780).fillRect(x-4,443,8,5);
              }

              for(const x of [320,640]){
                floor.fillStyle(0x493951).fillRoundedRect(x-43,76,86,53,4);
                floor.fillStyle(0x886b91).fillRect(x-39,80,78,45);
                for(let j=0;j<4;j++){
                  const px=x-28+j*19,c=[0x9bd5b0,0xcba4e2,0x91c8e2,0xe6b38e][j];
                  floor.fillStyle(c,.15).fillCircle(px,106,15);
                  floor.fillStyle(0x493951).fillRoundedRect(px-7,95,14,25,4);
                  floor.fillStyle(c).fillRoundedRect(px-5,103,10,15,3);
                  floor.fillStyle(0xd4b18b).fillRect(px-3,91,6,5);
                  floor.fillStyle(0xf4e5dc,.7).fillRect(px-3,105,2,8);
                }
              }
              for(const x of [110,850]){
                floor.fillStyle(0x9b83c5,.16).fillEllipse(x,462,66,36);
                for(let j=0;j<3;j++){
                  const px=x+(j-1)*12,h=22+(j===1?12:0);
                  floor.fillStyle(0x69518e).fillTriangle(px-8,460,px+8,460,px,460-h);
                  floor.fillStyle(0xc5b0e9).fillTriangle(px-4,458,px,460-h,px+2,455);
                }
              }
              for(let j=0;j<10;j++){
                const mote=this.add.circle(440+j*9,205+(j%3)*8,2,0xd9f5b4,.65).setDepth(270);
                this.tweens.add({targets:mote,y:155+(j%4)*9,alpha:0,duration:1700+j*130,repeat:-1,delay:j*110});
              }
            }
            if(room==="hall"){
              const stage=this.add.graphics().setDepth(310);
              stage.fillStyle(0x523547).fillRoundedRect(355,270,250,65,8);
              stage.fillStyle(0xb88a65).fillRect(365,280,230,45);
              stage.fillStyle(0x9b4761).fillRect(355,270,28,65).fillRect(577,270,28,65);
              stage.fillStyle(0xe7c38a).fillRect(355,270,250,6);
            }
            if(room==="hall"){
              const desk=this.add.graphics().setDepth(369);
              desk.fillStyle(0x48343b,.25).fillEllipse(240,369,130,18);
              desk.fillStyle(0x674839).fillRoundedRect(180,311,120,58,4);
              desk.fillStyle(0xc29a70).fillRect(185,316,110,30);
              desk.fillStyle(0x96704e).fillRect(185,348,110,16);
              desk.fillStyle(0xe2bd86).fillRect(190,350,100,3);
              desk.fillStyle(0xf0dfb8).fillRect(202,321,24,19);
              for(let j=0;j<4;j++)desk.fillStyle(0xa88b70).fillRect(205,324+j*4,17,1);
              desk.fillStyle(0x594653).fillRect(264,321,17,15);
              desk.fillStyle(0xd9b77b).fillRect(268,317,9,5);
              const display=this.add.graphics().setDepth(373);
              display.fillStyle(0x62483d).fillRoundedRect(680,305,100,68,4);
              display.fillStyle(0x8a9caa).fillRect(685,310,90,45);
              for(let j=0;j<3;j++){
                const x=700+j*30;
                display.fillStyle(0xe4bf76).fillEllipse(x,326,17,13).fillRect(x-2,331,4,10).fillRect(x-7,341,14,4);
                display.fillStyle(0xffe3a3).fillRect(x-4,322,3,6);
              }
              display.fillStyle(0xd4b58b).fillRect(685,355,90,5);
              display.fillStyle(0xeff4ee,.22).fillTriangle(686,311,720,311,686,347);
              floor.fillStyle(0x64483c).fillCircle(480,99,24);
              floor.fillStyle(0xd8b681).fillCircle(480,99,20);
              floor.fillStyle(0xf1dfbb).fillCircle(480,99,16);
              floor.lineStyle(2,0x59433d).lineBetween(480,99,480,88).lineBetween(480,99,490,103);

              for(const x of [320,640]){
                floor.fillStyle(0x674b48).fillRect(x-29,77,58,5);
                floor.fillStyle(0xc9a46e).fillRect(x-32,76,6,7).fillRect(x+26,76,6,7);
                floor.fillStyle(0x745779).fillRect(x-23,83,46,39);
                floor.fillTriangle(x-23,122,x+23,122,x,139);
                floor.fillStyle(0xd9b77b).fillRect(x-20,86,3,35).fillRect(x+17,86,3,35);
                floor.fillStyle(0xe8cc94).fillCircle(x,101,10);
                floor.fillStyle(0x745779).fillRect(x-5,99,10,8).fillRect(x-1,94,2,5);
              }
              for(const x of [115,845]){
                floor.fillStyle(0x55423e,.22).fillEllipse(x,465,48,16);
                floor.fillStyle(0x80604e).fillRect(x-15,432,30,30);
                floor.fillStyle(0xd1ae7e).fillRect(x-19,428,38,6).fillRect(x-19,459,38,5);
                floor.fillStyle(0xb58b55).fillRect(x-3,409,6,18);
                floor.fillStyle(0xe9c77e).fillEllipse(x,406,24,18);
                floor.fillStyle(0xffe2a5).fillRect(x-5,401,3,7);
              }
            }
            if(room==="florist"){
              const work=this.add.graphics().setDepth(369);
              work.fillStyle(0x59463c,.25).fillEllipse(235,369,118,15);
              work.fillStyle(0x78563e).fillRoundedRect(180,311,110,58,4);
              work.fillStyle(0xd1ac83).fillRoundedRect(184,315,102,39,3);
              work.fillStyle(0xede0c4).fillTriangle(193,322,226,322,210,350);
              for(let j=0;j<5;j++){
                work.lineStyle(2,0x577d59).lineBetween(210,345,195+j*7,322);
                work.fillStyle([0xe5a4b5,0xe9cf91,0xbca5d5][j%3]).fillCircle(195+j*7,322,5);
                work.fillStyle(0xf3d69a).fillCircle(195+j*7,322,2);
              }
              work.fillStyle(0x667b80).fillRect(250,327,20,3);
              work.fillStyle(0x8d6271).fillCircle(247,325,4).fillCircle(247,331,4);
              const rack=this.add.graphics().setDepth(420);
              rack.fillStyle(0x674d3d).fillRoundedRect(675,360,100,60,4);
              rack.fillStyle(0xc39b72).fillRect(679,364,92,48);
              for(let j=0;j<4;j++){
                const x=689+j*23;
                rack.fillStyle(0xb87d60).fillRoundedRect(x-8,393,16,16,3);
                rack.fillStyle(0x587d59).fillEllipse(x-4,386,12,18).fillEllipse(x+5,382,12,22);
                rack.fillStyle(0x9bb17a).fillEllipse(x+2,380,5,12);
              }
              rack.fillStyle(0xe1b98d).fillRect(677,410,96,5);

              for(const x of [320,640]){
                floor.fillStyle(0x654b40).fillRect(x-43,79,86,49);
                floor.fillStyle(0xc8a47e).fillRect(x-39,83,78,41);
                for(let j=0;j<4;j++){
                  const px=x-28+j*19;
                  floor.fillStyle(0xa96e58).fillRoundedRect(px-7,110,14,13,3);
                  floor.fillStyle(0xe1ac8b).fillRect(px-8,109,16,3);
                  floor.fillStyle(0x52785b).fillRect(px-1,91,2,19).fillEllipse(px-5,101,10,5).fillEllipse(px+5,96,10,5);
                  for(let k=0;k<5;k++){
                    const angle=k*Math.PI*2/5;
                    floor.fillStyle([0xe8a8bb,0xe8cf91,0xbca6d7,0xf0ddd0][j]).fillCircle(px+Math.cos(angle)*4,91+Math.sin(angle)*4,3);
                  }
                  floor.fillStyle(0xd8a65d).fillCircle(px,91,2);
                }
              }
              for(const x of [110,850]){
                floor.fillStyle(0x4d6652,.22).fillEllipse(x,470,42,14);
                floor.fillStyle(0xb57c61).fillRoundedRect(x-13,448,26,22,4);
                floor.fillStyle(0xe1ad8b).fillRect(x-15,445,30,5);
                for(let j=0;j<5;j++){
                  const dx=(j-2)*6;
                  floor.fillStyle(0x52785b).fillEllipse(x+dx,433-Math.abs(dx)/2,12,28);
                  floor.fillStyle(0x8ba77a).fillEllipse(x+dx-2,429-Math.abs(dx)/2,5,16);
                }
              }
            }
            if(room==="library"){
              for(const x of [175,785]){
                const chair=this.add.graphics().setDepth(383);
                chair.fillStyle(0x49363b,.25).fillEllipse(x,383,88,18);
                chair.fillStyle(0x62463f).fillRoundedRect(x-39,312,78,70,8);
                chair.fillStyle(0x866479).fillRoundedRect(x-30,317,60,35,7);
                chair.fillStyle(0xb58e9e).fillRoundedRect(x-27,348,54,26,5);
                chair.fillStyle(0x997488).fillRoundedRect(x-39,342,14,35,5).fillRoundedRect(x+25,342,14,35,5);
                chair.fillStyle(0xe1b78b).fillRoundedRect(x-13,324,26,20,4);
                chair.fillStyle(0x65483b).fillRect(x-29,378,8,6).fillRect(x+21,378,8,6);
              }
              for(const x of [260,700]){
                const table=this.add.graphics().setDepth(474);
                table.fillStyle(0x49363b,.25).fillEllipse(x,474,90,16);
                table.fillStyle(0x76513e).fillRoundedRect(x-42,427,84,48,4);
                table.fillStyle(0xc39a70).fillRoundedRect(x-38,430,76,34,3);
                table.fillStyle(0xf0dcb6).fillRect(x-29,438,15,19).fillRect(x-13,438,15,19);
                table.fillStyle(0x87664d).fillRect(x-14,438,2,19);
                for(let j=0;j<4;j++)table.fillStyle(0xb39b7e).fillRect(x-26,441+j*4,9,1).fillRect(x-10,441+j*4,9,1);
                table.fillStyle(0x795c49).fillEllipse(x+23,453,18,7).fillRect(x+21,429,4,23);
                table.fillStyle(0xf2d29b,.18).fillCircle(x+23,426,23);
                table.fillStyle(0xe2bb80).fillTriangle(x+10,436,x+36,436,x+23,415);
              }

              for(const x of [320,640]){
                floor.fillStyle(0x513d38).fillRect(x-43,72,86,58);
                floor.fillStyle(0x9e7657).fillRect(x-39,76,78,50);
                for(let row=0;row<2;row++){
                  const y=79+row*24;
                  for(let j=0;j<9;j++){
                    const h=13+j%4*2,px=x-35+j*8;
                    floor.fillStyle([0x87647e,0x647f73,0xc3a06d,0x995e55][(j+row)%4]).fillRect(px,y+20-h,6,h);
                    floor.fillStyle(0xe2c89b,.8).fillRect(px+1,y+17-h,4,2);
                  }
                  floor.fillStyle(0x604638).fillRect(x-39,y+20,78,4);
                }
              }
              for(const x of [210,750]){
                floor.fillStyle(0x644c43,.25).fillEllipse(x,475,72,24);
                floor.fillStyle(0x76534b).fillRoundedRect(x-30,440,60,32,6);
                floor.fillStyle(0xa77c72).fillRoundedRect(x-25,443,50,22,4);
                floor.fillStyle(0xd5b69a).fillRect(x-21,446,42,3);
              }
              floor.fillStyle(0x62483c).fillRect(465,145,30,25);
              floor.fillStyle(0xd5b17d).fillRect(478,129,4,25);
              floor.fillStyle(0xe7c98e).fillTriangle(465,138,480,120,495,138);
              floor.fillStyle(0xffdf98,.13).fillEllipse(480,164,110,65);
            }
            if(room==="library"){
              for(const x of [320,640]){
                floor.fillStyle(0x503a36).fillRect(x-44,72,88,65);
                floor.fillStyle(0xa17b59).fillRect(x-40,76,80,57);
                for(let row=0;row<2;row++){
                  const y=80+row*27;
                  floor.fillStyle(0x654b40).fillRect(x-36,y,72,23);
                  for(let j=0;j<9;j++){
                    const px=x-34+j*8,h=14+(j*7%8);
                    floor.fillStyle([0x91677b,0x73918a,0xb99461,0x97644f][(j+row)%4]).fillRect(px,y+22-h,6,h);
                    floor.fillStyle(0xe2c18b,.8).fillRect(px+1,y+17,4,2);
                  }
                  floor.fillStyle(0xc39a70).fillRect(x-39,y+23,78,3);
                }
              }
              // Open-book motif woven into the reading-room carpet.
              floor.fillStyle(0xe5d1a6).fillRect(458,387,21,23).fillRect(481,387,21,23);
              floor.fillStyle(0x88654f).fillRect(479,387,2,23);
              for(let j=0;j<4;j++)floor.fillStyle(0xb49a78).fillRect(462,391+j*4,13,1).fillRect(485,391+j*4,13,1);
            }
            if(room==="bakery"){
              const oven=this.add.graphics().setDepth(235);
              oven.fillStyle(0x65483e,.3).fillEllipse(155,233,94,17);
              oven.fillStyle(0x78594d).fillRoundedRect(111,151,88,84,6);
              oven.fillStyle(0xc39b7c).fillRoundedRect(116,156,78,72,4);
              oven.fillStyle(0x49383b).fillRoundedRect(126,175,58,42,7);
              oven.fillStyle(0xa86a49).fillRoundedRect(132,181,46,30,5);
              oven.fillStyle(0xe4b16c).fillEllipse(155,203,32,12);
              oven.fillStyle(0xe5c7a1).fillRect(137,171,36,4);
              for(let j=0;j<3;j++)oven.fillStyle(0x725348).fillCircle(139+j*16,163,3);
              for(const [x,y] of [[300,410],[650,455]]){
                const cafe=this.add.graphics().setDepth(y+38);
                cafe.fillStyle(0x62483e,.25).fillEllipse(x,y+30,108,22);
                for(const dx of [-39,39]){
                  cafe.fillStyle(0x79543e).fillRoundedRect(x+dx-10,y-14,20,35,3);
                  cafe.fillStyle(0xc9957e).fillRoundedRect(x+dx-8,y-4,16,18,3);
                }
                cafe.fillStyle(0x79543e).fillRect(x-5,y+7,10,25);
                cafe.fillStyle(0x936649).fillEllipse(x,y+3,65,42);
                cafe.fillStyle(0xd8ad80).fillEllipse(x,y-2,65,38);
                cafe.fillStyle(0xf3e0c4).fillEllipse(x-13,y-3,18,12);
                cafe.fillStyle(0xb77c50).fillEllipse(x-13,y-5,12,8);
                cafe.fillStyle(0xf2d8b9).fillRoundedRect(x+8,y-10,12,12,3);
                cafe.fillStyle(0x80533d).fillEllipse(x+14,y-9,9,5);
              }

              for(const x of [320,640]){
                floor.fillStyle(0x65483c).fillRoundedRect(x-43,76,86,45,3);
                floor.fillStyle(0xd8b28a).fillRect(x-39,80,78,37);
                floor.fillStyle(0x93664b).fillRect(x-39,97,78,3);
                for(let j=0;j<4;j++){
                  const px=x-29+j*19;
                  floor.fillStyle(0x96613e).fillEllipse(px,91,16,10);
                  floor.fillStyle(0xe7b679).fillEllipse(px,89,14,8);
                  floor.fillStyle(0xf8d99d).fillRect(px-3,86,2,5);
                  floor.fillStyle(0xb77758).fillRect(px-6,105,12,9);
                  floor.fillStyle(0xf3d4b4).fillEllipse(px,104,13,7);
                  floor.fillStyle(0xb85e6e).fillCircle(px,101,2);
                }
              }
              for(const x of [145,815]){
                floor.fillStyle(0x785343,.2).fillEllipse(x,480,54,18);
                floor.fillStyle(0x9e7658).fillRoundedRect(x-24,455,48,24,4);
                floor.fillStyle(0xd9b18a).fillRect(x-21,458,42,4);
                for(let j=0;j<4;j++)floor.fillStyle(0x79583e).fillRect(x-18+j*11,466,2,10);
                floor.fillStyle(0xe8c28c).fillEllipse(x-9,454,20,12).fillEllipse(x+9,452,20,14);
              }
            }
            if (room === "home") {
              floor.fillStyle(0x7e5554);
              floor.fillRect(370, 286, 220, 128);
              floor.lineStyle(6, 0xc08c73);
              floor.strokeRect(384, 300, 192, 100);
              // Cozy furniture with independent depth and matching collision footprints.
              const sofa=this.add.graphics().setDepth(443);
              sofa.fillStyle(0x352b38,.3).fillEllipse(735,440,145,20);
              sofa.fillStyle(0x634653).fillRoundedRect(670,377,130,65,8);
              sofa.fillStyle(0xa87987).fillRoundedRect(676,381,118,30,6);
              sofa.fillStyle(0xc69aa0).fillRoundedRect(682,407,51,26,5).fillRoundedRect(737,407,51,26,5);
              sofa.fillStyle(0x916575).fillRoundedRect(670,401,14,37,5).fillRoundedRect(786,401,14,37,5);
              sofa.fillStyle(0xe5c29b).fillRoundedRect(690,389,23,19,3);
              sofa.fillStyle(0x82978b).fillRoundedRect(757,389,23,19,3);
              sofa.fillStyle(0x614638).fillRect(680,439,8,6).fillRect(782,439,8,6);
              const cabinet=this.add.graphics().setDepth(226);
              cabinet.fillStyle(0x65473b).fillRoundedRect(92,170,76,56,3);
              cabinet.fillStyle(0xb98d68).fillRect(97,175,66,44);
              cabinet.fillStyle(0x8a604a).fillRect(129,177,3,40);
              cabinet.fillStyle(0xe6c18a).fillCircle(124,199,3).fillCircle(137,199,3);
              cabinet.fillStyle(0xe0b68c).fillRect(90,167,80,7);
              const hearth=this.add.graphics().setDepth(181);
              hearth.fillStyle(0x765752).fillRoundedRect(440,126,80,55,4);
              hearth.fillStyle(0xa78170).fillRect(445,130,70,46);
              hearth.fillStyle(0x44323a).fillRoundedRect(458,143,44,33,8);
              hearth.fillStyle(0xd78a50).fillTriangle(465,173,495,173,480,147);
              hearth.fillStyle(0xffd18a).fillTriangle(473,173,488,173,481,158);
              hearth.fillStyle(0xd6ad8a).fillRect(436,124,88,7);
              // Woven rug, warm timber trim and a personal birthday gallery.
              floor.fillStyle(0x583d48,.25).fillRoundedRect(365,290,230,132,6);
              floor.fillStyle(0x9e7077).fillRoundedRect(370,286,220,128,5);
              floor.lineStyle(3,0xe2b990).strokeRoundedRect(380,296,200,108,3);
              floor.lineStyle(2,0x694957).strokeRect(390,306,180,88);
              for(let x=395;x<570;x+=22){
                floor.fillStyle(0xd9b18c).fillRect(x,311,8,3).fillRect(x,386,8,3);
                floor.fillStyle(0xe4c3a0).fillRect(x,280,3,6).fillRect(x,414,3,6);
              }
              for(let j=0;j<3;j++){
                const x=440+j*40;
                floor.fillStyle(0x694957).fillRect(x-10,340,20,20);
                floor.fillStyle(0xe0b38c).fillRect(x-5,345,10,10);
              }
              for(const x of [320,640]){
                floor.fillStyle(0x654a43).fillRect(x-22,78,44,36);
                floor.fillStyle(0xe0bb8e).fillRect(x-18,82,36,28);
                floor.fillStyle(0x809b91).fillRect(x-14,86,28,20);
                floor.fillStyle(0xf3d6a0).fillCircle(x+7,91,4);
                floor.fillStyle(0x58755d).fillTriangle(x-14,106,x-2,91,x+14,106);
              }

            }
            if (room === "home" || room === "bakery" || room === "library" || room === "florist" || room === "hall") {
              for(let x=52;x<900;x+=48){
                floor.fillStyle(0xb88769,0.18).fillRect(x,68,3,460);
              }
              for(const x of [180,480,780]){
                floor.fillStyle(0x392d40).fillRect(x-43,76,86,54);
                floor.fillStyle(0x91b5bd).fillRect(x-37,82,74,42);
                floor.fillStyle(0xe0c29b).fillRect(x-2,82,4,42).fillRect(x-37,101,74,4);
              }
              floor.fillStyle(0x936c54).fillRect(440,530,80,14);
              floor.fillStyle(0xd7b48a).fillRect(448,534,64,6);
            }
            if(["home","bakery","library","florist","hall","magic","academy"].includes(room)){
              const palette=room==="academy"?[0x34345c,0xe7cf91]:room==="magic"?[0x594469,0xb69ac8]:room==="florist"?[0x79947a,0xe6b7b6]:room==="library"?[0x765b55,0xc7a77e]:room==="hall"?[0x826487,0xe8c98e]:[0xa87678,0xe6c39b];
              if(room!=="home"){
                floor.fillStyle(palette[0],.8).fillRoundedRect(350,340,260,135,8);
                floor.lineStyle(3,palette[1]).strokeRoundedRect(360,350,240,115,6);
                for(let x=375;x<600;x+=24)floor.fillStyle(palette[1],.65).fillRect(x,356,8,4).fillRect(x,455,8,4);
              }
              for(const x of [85,875]){
                floor.fillStyle(0x55423e,.3).fillEllipse(x,145,35,12);
                floor.fillStyle(0xb08065).fillRect(x-11,123,22,20);
                floor.fillStyle(0xd3a184).fillRect(x-13,120,26,5);
                floor.fillStyle(0x577c58).fillRect(x-2,95,4,25).fillEllipse(x-9,105,17,9).fillEllipse(x+9,99,17,9);
              }
              if(room==="magic")for(let i=0;i<8;i++){const bubble=this.add.circle(451+i*8,210,2+i%3,0xc7e9a4,.65).setDepth(265);this.tweens.add({targets:bubble,y:175-i%3*8,alpha:0,duration:1300+i*150,repeat:-1});}
            }
            obstacles.forEach(([x, y, width, height], index) => {
              this.add.rectangle(x, y + 9, width, height, 0x221c28);
              this.add.rectangle(x, y, width, height, forest ? 0x48684c : 0x9c6871).setStrokeStyle(4, 0x332638);
              if (forest) {
                for (let offset = -width / 2 + 18; offset < width / 2; offset += 34) {
                  this.add.rectangle(x + offset, y + 6, 9, 35, 0x684b44);
                  this.add.triangle(x + offset, y - 16, 0, 46, 22, 0, 44, 46, 0x355c48);
                  this.add.triangle(x + offset, y - 29, 0, 32, 16, 0, 32, 32, 0x6a8b5b);
                }
              } else {
                const g=this.add.graphics().setDepth(y+height/2);
                const l=x-width/2,t=y-height/2;
                g.fillStyle(0x594139).fillRect(l,t,width,height);
                g.fillStyle(0xb58a68).fillRect(l+4,t+4,width-8,height-8);
                if(room==="home"&&index===0){
                  g.fillStyle(0x79543f).fillRect(l,t,12,height);
                  g.fillStyle(0xf4dfbf).fillRoundedRect(l+14,t+5,width-20,height-10,5);
                  g.fillStyle(0xe9c7a5).fillRoundedRect(l+19,t+10,32,height-20,5);
                  g.fillStyle(0x997b9e).fillRect(l+55,t+6,width-61,height-12);
                  for(let xx=l+60;xx<l+width-8;xx+=12)g.fillStyle(0xc5a5bc).fillRect(xx,t+10,2,height-20);
                }else{
                  g.fillStyle(0xd8b38a).fillRect(l+4,t+4,width-8,12);
                  g.fillStyle(0x79543f).fillRect(l+5,t+height-10,width-10,6);
                  for(let xx=l+12;xx<l+width-16;xx+=28){
                    if(room==="bakery"){
                      g.fillStyle(0x78503c).fillEllipse(xx+7,y,22,16);
                      g.fillStyle(0xe7b779).fillEllipse(xx+7,y-3,19,13);
                      g.fillStyle(0xffdc9d).fillRect(xx+3,y-6,8,3);
                      if(Math.floor(xx/28)%2===0){
                        g.fillStyle(0xf2d4bc).fillRoundedRect(xx-2,y-9,19,12,3);
                        g.fillStyle(0xb96d78).fillRect(xx-1,y-3,17,3);
                        g.fillStyle(0xf8e5cf).fillEllipse(xx+7,y-9,19,7);
                        g.fillStyle(0xc25e6c).fillCircle(xx+7,y-12,3);
                      }else{
                        g.fillStyle(0xa66c42).fillRect(xx+2,y-5,2,5).fillRect(xx+8,y-6,2,5);
                      }

                    }else if(room==="library"){
                      g.fillStyle(0x604638).fillRect(xx-2,y-16,24,29);
                      g.fillStyle(0xc39a70).fillRect(xx-2,y+11,24,3);
                      for(let j=0;j<4;j++){g.fillStyle([0x8c667e,0x76928b,0xc3a06d,0x9e7560][j]).fillRect(xx+j*5,y-13+(j%2)*3,4,23-(j%2)*3);g.fillStyle(0xe5cda2,.7).fillRect(xx+j*5,y-5,4,2);}
                    }else if(room==="florist"){
                      g.fillStyle(0xc58d70).fillRect(xx+3,y,14,12);
                      g.fillStyle(0x62875f).fillRect(xx+9,y-15,3,17).fillEllipse(xx+4,y-5,9,5);
                      g.fillStyle([0xe6a5b3,0xe5c58d,0xb9a5d4][Math.floor(xx/28)%3]).fillCircle(xx+10,y-15,6);
                      g.fillStyle(0xf7e2a8).fillCircle(xx+10,y-15,2);
                    }else if(room==="hall"){
                      g.fillStyle(0xdac59b).fillRect(xx,y-12,20,23);
                      g.fillStyle(0x9e7d66).fillRect(xx+4,y-7,12,2).fillRect(xx+4,y-2,10,2).fillRect(xx+4,y+3,12,2);
                    }else if(room==="magic"){
                      g.fillStyle(0x473b59).fillRect(xx,y-8,14,18);
                      g.fillStyle([0x8cb8a0,0xd4a1bc,0x99b4d6][Math.floor(xx/28)%3]).fillRect(xx+2,y-4,10,12);
                      g.fillStyle(0xe0bd85).fillRect(xx+4,y-12,6,5);
                    }else{
                      g.fillStyle(0x805b48).fillRect(xx,y-5,20,16);
                      g.fillStyle(0xd4ac83).fillRect(xx+2,y-3,16,12);
                      g.fillStyle(0xf4d7a2).fillRect(xx+8,y+2,5,3);
                    }
                  }
                }
              }
            });
          }

          const inspect = (marker: Place) => {
            if (dialogueOpen.current) return;
            this.destination = null;
            this.destinationPlace = null;
            dialogueOpen.current = true;
            tone(740,.16,.06,"triangle");
            setPlace(marker);
          };
          if(world==="animal"){
            const festival=this.add.graphics().setDepth(3998);
            const colors=[0xe6b75f,0xd989a0,0x92c5a1,0xb6a0dc];
            const cx=mapWidth*.5,cy=mapHeight*.29;
            festival.lineStyle(2,0x775044);festival.beginPath();festival.moveTo(cx-110,cy);festival.lineTo(cx,cy+15);festival.lineTo(cx+110,cy);festival.strokePath();
            for(let i=0;i<12;i++){const x=cx-105+i*19,y=cy+15*(1-Math.abs(x-cx)/110);festival.fillStyle(colors[i%4]);festival.fillTriangle(x,y,x+13,y,x+6,y+17);}
            for(const x of [cx-115,cx+115]){festival.fillStyle(0x78513d);festival.fillRect(x-7,cy+25,14,20);festival.fillStyle(0xffdc83);festival.fillRect(x-4,cy+28,8,14);}
            festival.setVisible(!!kingdomProgressRef.current.animalRoyalFestival);
            let celebrated=!!kingdomProgressRef.current.animalRoyalFestival;
            this.events.on("update",()=>{const active=!!kingdomProgressRef.current.animalRoyalFestival;festival.setVisible(active);if(active&&!celebrated){for(let i=0;i<24;i++){const confetti=this.add.rectangle(cx+(i%8-4)*22,cy-20-Math.floor(i/8)*15,5,7,colors[i%4]).setDepth(3999);this.tweens.add({targets:confetti,y:cy+100,x:confetti.x+(i%2?30:-30),angle:180,alpha:0,duration:1000+i*25,onComplete:()=>confetti.destroy()});}}celebrated=active;});
          }
          if(world==="town"&&room==="town"){
            const colors=[0xe6b75f,0xd989a0,0x92c5a1,0xb6a0dc];
            const cx=mapWidth*.5,cy=mapHeight*.22;
            const flags=this.add.graphics().setDepth(3998);
            flags.lineStyle(2,0x775044);flags.beginPath();flags.moveTo(cx-100,cy);flags.lineTo(cx,cy+12);flags.lineTo(cx+100,cy);flags.strokePath();
            for(let i=0;i<10;i++){const x=cx-95+i*20,y=cy+12*(1-Math.abs(x-cx)/100);flags.fillStyle(colors[i%4]);flags.fillTriangle(x,y,x+12,y,x+6,y+14);}
            const balloons=this.add.graphics().setDepth(3998);
            for(const side of [-1,1])for(let i=0;i<3;i++){const x=cx+side*(110+i*12),y=cy+30-i*12;balloons.lineStyle(1,0xcbb89a);balloons.lineBetween(x,y+7,cx+side*120,cy+60);balloons.fillStyle(colors[(i+(side===1?1:0))%4]);balloons.fillRect(x-5,y-7,10,14);balloons.fillRect(x-7,y-4,14,8);balloons.fillStyle(0xffeed4,.7);balloons.fillRect(x-4,y-5,2,4);}
            const stars=this.add.graphics().setDepth(3999);
            for(let i=0;i<12;i++){const x=cx-95+i*17,y=cy-12-(i%3)*9;stars.fillStyle(0xffdc83);stars.fillRect(x-1,y-4,3,9);stars.fillRect(x-4,y-1,9,3);}
            const refresh=()=>{const stage=birthdayDecorationRef.current;flags.setVisible(stage>=1);balloons.setVisible(stage>=2);stars.setVisible(stage>=3);};
            refresh();this.events.on("update",refresh);
          }
          places.forEach((marker) => {
            const index = world === "animal" ? kingdomQuestSpots.findIndex(s=>s.name===marker.name) : -1;
            const spot = kingdomQuestSpots[index];
            const visible = () => placeAvailable(marker);
            if(world==="animal"){
              const chest=marker.name==="Royal Treasure Chest";
              const treasureIndex=animalTreasures.findIndex(t=>t.name===marker.name);
              if(chest||treasureIndex>=0){
                const art=this.add.image(marker.x,marker.y-24,"animal-treasure-"+(chest?3:treasureIndex)).setDepth(marker.y).setDisplaySize(chest?56:40,chest?56:40);
                this.events.on("update",(time:number)=>{art.setVisible(visible());if(chest){const key="animal-treasure-"+(kingdomProgressRef.current.animalRoyalChest?4:3);if(art.texture.key!==key){art.setTexture(key).setDisplaySize(56,56);if(kingdomProgressRef.current.animalRoyalChest){this.tweens.add({targets:art,scaleX:art.scaleX*1.2,scaleY:art.scaleY*1.2,duration:220,yoyo:true});for(let i=0;i<12;i++){const angle=i*Math.PI/6;const spark=this.add.circle(art.x,art.y,3,0xffdf83).setDepth(4001);this.tweens.add({targets:spark,x:art.x+Math.cos(angle)*48,y:art.y+Math.sin(angle)*48,alpha:0,duration:650,onComplete:()=>spark.destroy()});}}}}else art.y=marker.y-24+Math.sin(time/550+treasureIndex)*2;});
              }
            }
            if (spot && this.textures.exists("kingdom-item-"+index)) {
              const art = this.add.image(marker.x,marker.y-20,"kingdom-item-"+index).setDepth(marker.y).setDisplaySize(40,40);
              art.setVisible(visible());
              const glow = this.add.circle(marker.x+15,marker.y-36,2,0xffe5a3).setDepth(marker.y+1);
              this.events.on("update",(time:number)=>{const show=visible();art.setVisible(show);glow.setVisible(show);if(show){art.y=marker.y-20+Math.sin(time/550+index)*2;glow.setAlpha(0.35+0.3*(1+Math.sin(time/400+index)));}});
            }
            const markerLabel = this.add.text(marker.x, marker.y, marker.name, {
              fontSize: "14px", color: "#fff0be", backgroundColor: "#49304a", padding: { x: 7, y: 4 },
            }).setOrigin(0.5).setDepth(4000).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
              if (dialogueOpen.current || !visible()) return;
              if (Phaser.Math.Distance.Between(this.player.x, this.player.y, marker.x, marker.y) > 65) {
                this.destinationNPC = null;
                this.destinationPlace = marker;
                this.navigate(marker.x,marker.y);
              } else {
                inspect(marker);
              }
            });
            if(spot){markerLabel.setVisible(visible());this.events.on("update",()=>{const show=visible();markerLabel.setVisible(show);if(markerLabel.input)markerLabel.input.enabled=show;});}
          });

          currentNPCs.forEach((npc) => {
            const sprite = this.add.image(
              npc.x,
              npc.y,
              this.textures.exists(npc.image) ? npc.image : "player"
            );

            const height = world === "animal" ? (npc.name === "King Leon" ? 76 : npc.name === "Bruno" || npc.name === "Milo" ? 52 : 42) : 72;
            sprite.setScale(height / sprite.height);
            sprite.setOrigin(0.5, 1);
            sprite.setDepth(npc.y);
            const idleScale=sprite.scaleY;
            this.tweens.add({targets:sprite,scaleY:idleScale*1.025,duration:950+(npc.x%350),yoyo:true,repeat:-1,ease:"Sine.inOut"});
            const shadow=this.add.ellipse(npc.x, npc.y - 3, height * 0.48, 12, 0x26382d, 0.25).setDepth(npc.y - 1);
            const talk = () => {
              if (dialogueOpen.current) return;
              this.destinationPlace = null;
              if (Math.hypot(this.player.x-npc.x,this.player.y-npc.y)>75) {
                this.destinationNPC=npc;
                this.navigate(npc.x,npc.y);
                return;
              }
              this.destinationNPC=null;
              sprite.setFlipX(this.player.x<npc.x);
              dialogueOpen.current = true;
              this.destination = null;
              this.waypoints=[];
              setActiveNPC(npc);
              setMessage("");
            };
            const indicator=this.add.graphics().setDepth(3999);

            sprite.setInteractive({ useHandCursor: true }).on("pointerdown", talk);

            const label=this.add.text(
              npc.x,
              npc.y - height - 12,
              npc.name,
              {
                fontSize: "11px",
                color: "#f5d5a3",
                backgroundColor: "#29283d",
                padding: { x: 5, y: 3 },
              }
            ).setOrigin(0.5).setDepth(4000)
              .setInteractive({ useHandCursor: true }).on("pointerdown", talk);
            this.residents.push({npc,sprite,indicator,homeX:npc.x,homeY:npc.y,shadow,label});
          });

          const spawn = world === "animal" ? { x: 480, y: 350 } : room === "town" ? townReturn.current ?? { x: 208 * factor, y: 510 * factor } : { x: 480, y: 475 };
          this.player = this.add.image(spawn.x, spawn.y, "player");
          if(form !== "cat" && !party?.customColors && party?.avatarTone) this.player.setTint(parseInt(party.avatarTone,16));

          this.player.setScale(
            (form === "cat" ? 55 : 72) /
            this.player.height
          );

          this.playerShadow = this.add.ellipse(spawn.x, spawn.y - 3, 34, 12, 0x26382d, 0.28);
          this.accessoryArt=this.add.graphics();
          this.player.setOrigin(0.5, 1);
          this.player.setDepth(spawn.y);
          if(form === "cat"){this.animalAdornment=this.add.image(spawn.x,spawn.y,"animal-accessory-0").setVisible(false);this.animalNeckAdornment=this.add.image(spawn.x,spawn.y,"animal-accessory-0").setVisible(false);}
          if(fixedInterior){
            const fitRoom=()=>{
              const camera=this.cameras.main;
              camera.removeBounds();
              camera.setZoom(Math.min(this.scale.width/mapWidth,this.scale.height/mapHeight)*.92);
              camera.centerOn(mapWidth/2,mapHeight/2);
            };
            fitRoom();
            this.scale.on("resize",fitRoom);
            this.events.once("shutdown",()=>this.scale.off("resize",fitRoom));
          }else this.cameras.main.startFollow(this.player, true, 0.12, 0.12);

          this.cursors =
            this.input.keyboard!.createCursorKeys();

          this.keys = this.input.keyboard!.addKeys(
            "W,A,S,D,E,ESC,SHIFT"
          ) as Record<
            string,
            Phaser.Input.Keyboard.Key
          >;

          this.add.text(
            20,
            548,
            "Arrows or tap the map to move | Tap a character or press E to talk",
            {
              fontSize: "14px",
              color: "#ffffff",
              backgroundColor: "#29283d",
              padding: { x: 8, y: 6 },
            }
          ).setScrollFactor(0).setDepth(3000).setVisible(!expanded);
        }

        update(_time: number, delta: number) {
          if (
            Phaser.Input.Keyboard.JustDown(
              this.keys.ESC
            )
          ) {
            dialogueOpen.current = false;
            setActiveNPC(null);
            setStoryOpen(false);
            setPlace(null);
            setMessage("");
          }

          if(this.cropArt){
            const g=this.cropArt;g.clear();
            const planted=farmPlantRef.current;
            if(planted){const age=Math.max(0,Date.now()-planted),stage=age>=60000?3:age>=30000?2:1;
              for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=134+i*65,y=192+j*25;
                g.fillStyle(0x55754b).fillRect(x-1,y-stage*4,3,stage*4);
                g.fillStyle(0x83a95e).fillRect(x-stage*3,y-stage*3,stage*3,3).fillRect(x+1,y-stage*4,stage*3,3);
                if(stage===3)g.fillStyle(0xe9a25f).fillRect(x-3,y-12,7,6);
              }
            }
          }
          if(this.streetLights){
            const g=this.streetLights;g.clear();
            if(nightRef.current||minuteRef.current>=1140||minuteRef.current<420)for(const [x,y] of [[340,680],[490,830],[850,680],[1190,830],[1300,420],[1470,680]]){
              if(obstacles.some(([ox,oy,w,h])=>Math.abs(x-ox)<w/2+15&&Math.abs(y-oy)<h/2+15))continue;
              const pulse=(.94+.06*Math.sin(_time/850+x))*(nightRef.current?1:.55);
              g.fillStyle(0xffd38a,.035*pulse).fillEllipse(x,y,145,80);
              g.fillStyle(0xffd38a,.07*pulse).fillEllipse(x,y,100,54);
              g.fillStyle(0xffd38a,.11*pulse).fillEllipse(x,y,66,36);
              g.fillStyle(0xffe4a6,.12*pulse).fillEllipse(x,y,36,20);
            }
          }
          if(this.windowLights){
            const g=this.windowLights;g.clear();
            if(nightRef.current)for(const [x,y] of [[416,910],[760,578],[950,278],[1700,850],[580,260],[1220,560],[1580,380]]){g.fillStyle(0xffd99a,.06).fillEllipse(x,y+8,110,42);g.fillStyle(0xffe0a4,.09).fillEllipse(x,y+8,62,25);}
            if(nightRef.current)for(const [x,y,w] of [[416,838,200],[760,506,224],[950,210,220],[1700,780,200]])for(const side of [-1,1]){const wx=x+side*w*.3;g.fillStyle(0xffce76,0.12).fillEllipse(wx,y+20,64,52);g.fillStyle(0xffdf8a,0.22).fillRect(wx-14,y+9,28,24);}
          }
          if(this.waterArt){
            const g=this.waterArt;g.clear();
            for(let i=0;i<7;i++){const x=365+(i*23)%145,y=405+(i*17)%56;const shift=Math.sin(_time/650+i)*5;g.fillStyle(0xc4ded5,0.35+0.15*Math.sin(_time/500+i)).fillRect(x+shift,y,12,2);}
            const f=this.fountainWater;f?.clear();
            for(let i=0;i<12;i++){const phase=(_time/850+i/12)%1;const side=i%2?1:-1;const x=1020+side*(5+phase*20),y=603+phase*39;f?.fillStyle(0xc7efed,1-phase*.65).fillRect(Math.round(x),Math.round(y),2,4);} for(let i=0;i<5;i++){const p=(_time/1200+i/5)%1;f?.fillStyle(0xd4eee7,.5*(1-p)).fillRect(1000+i*9,640+p*9,5+p*8,1);}
          }
          if(this.ambientArt){
            const g=this.ambientArt;g.clear();
            const dark=nightRef.current;
            for(let i=0;i<36;i++){
              const x=(i*137+Math.sin(_time/1800+i)*22+mapWidth)%mapWidth;
              const y=(i*193+_time*(dark?.009:season==="winter"?.035:.018))%mapHeight;
              const pulse=.45+.25*Math.sin(_time/600+i);
              if(dark){g.fillStyle(0xffdf8a,pulse*.15).fillCircle(x,y,7);g.fillStyle(0xffe9ad,pulse).fillRect(x,y,2,2);}
              else if(season==="winter"){g.fillStyle(0xffffff,.7).fillRect(x,y,3,3);}
              else if(season==="spring"||season==="autumn"){g.fillStyle(season==="spring"?0xf2b7cc:0xdba35d,.75).fillRect(x,y,4,2).fillRect(x+1,y-1,2,4);}
              else {g.fillStyle(0xffe6a0,pulse*.6).fillRect(x,y,2,2);}
            }
          }
          if (dialogueOpen.current) return;

          const running=this.keys.SHIFT.isDown||touchRun.current;
          const mountBonus = room==="prehistoric" && form==="human" && !progress.dinosaurForm && progress.dinosaurMount && (progress.dinosaurEggs?.[progress.dinosaurMount]?.bond??0)>=100 ? (progress.dinosaurMount==="velociraptor"?1.5:1.25) : 1;
          const speed = (running?255:175) * mountBonus * Math.min(delta, 50) / 1000;
          for(const {npc,sprite,indicator,homeX,homeY,shadow,label} of this.residents){
            const oldX=npc.x,oldY=npc.y;
            if(expanded && this.destinationNPC!==npc && !this.destination){
              const phase=minuteRef.current>=360&&minuteRef.current<720?0:minuteRef.current>=720&&minuteRef.current<1080?1:2;
              const routines:Record<string,number[][]>={
                Lily:[[0,0],[-65,35],[35,90]],
                Oliver:[[0,0],[-95,-65],[-45,70]],
                Luna:[[0,0],[-80,-65],[-105,-110]],
                Theo:[[0,0],[65,65],[25,-75]]
              };
              const offsets=npc.guest?[[0,0],[Math.sin(homeX)*28,Math.cos(homeY)*24],[Math.cos(homeX)*32,Math.sin(homeY)*24]]:routines[npc.name]??[[0,0],[60,35],[-55,45]];
              const [ox,oy]=offsets[phase];
              const tx=Phaser.Math.Clamp(homeX+ox,35,mapWidth-35),ty=Phaser.Math.Clamp(homeY+oy,50,mapHeight-50);
              const d=Math.hypot(tx-npc.x,ty-npc.y);
              if(d>2 && Math.hypot(this.player.x-npc.x,this.player.y-npc.y)>125){const step=Math.min(d,38*Math.min(delta,50)/1000);const nx=npc.x+(tx-npc.x)/d*step,ny=npc.y+(ty-npc.y)/d*step;if(!blocked(nx,ny)){sprite.setFlipX(nx<npc.x);npc.x=nx;npc.y=ny;}}
              sprite.setPosition(npc.x,npc.y).setDepth(npc.y);shadow.setPosition(npc.x,npc.y-3).setDepth(npc.y-1);label.setPosition(npc.x,npc.y-sprite.displayHeight-12);
            }
            const distance=Math.hypot(this.player.x-npc.x,this.player.y-npc.y);
            const moving=Math.hypot(npc.x-oldX,npc.y-oldY)>.01;
            const seed=homeX+homeY;
            sprite.setY(npc.y+(moving?-Math.abs(Math.sin(_time/95))*3:Math.sin(_time/850+seed)*.8));
            sprite.setAngle(moving?Math.sin(_time/95)*2:0);
            indicator.clear();
            if(distance<115){sprite.setFlipX(this.player.x<npc.x);const y=npc.y-sprite.displayHeight-33+Math.sin(_time/220)*3;indicator.fillStyle(0x493849).fillRoundedRect(npc.x-10,y-9,20,14,4);if(distance<65){indicator.fillStyle(0xf3b4c1).fillRect(npc.x-5,y-4,4,4).fillRect(npc.x+1,y-4,4,4).fillRect(npc.x-3,y,6,3).fillRect(npc.x-1,y+3,2,2);}else for(let j=0;j<3;j++)indicator.fillStyle(0xffe0a6,.45+.55*Math.max(0,Math.sin(_time/220-j))).fillRect(npc.x-5+j*4,y-3,2,2);}
          }

          let dx = 0;
          let dy = 0;

          if (
            this.cursors.left.isDown ||
            this.keys.A.isDown
          ) dx = -1;

          if (
            this.cursors.right.isDown ||
            this.keys.D.isDown
          ) dx = 1;

          if (
            this.cursors.up.isDown ||
            this.keys.W.isDown
          ) dy = -1;

          if (
            this.cursors.down.isDown ||
            this.keys.S.isDown
          ) dy = 1;

          if(Math.hypot(touchMove.current.x,touchMove.current.y)>.12){dx=touchMove.current.x;dy=touchMove.current.y;}
          if (dx || dy) {
            this.destinationNPC = null;
            this.destinationPlace = null;
            this.destination = null;
            this.waypoints=[];
          } else if (this.destination) {
            dx = this.destination.x - this.player.x;
            dy = this.destination.y - this.player.y;
            if (Math.hypot(dx, dy) <= speed) {
              if (!blocked(this.destination.x, this.destination.y)) this.player.setPosition(this.destination.x, this.destination.y);
              this.destination = this.waypoints.shift()??null;
              dx = 0;
              dy = 0;
            }
          }

          const length = Math.hypot(dx, dy) || 1;

          const nextX = Phaser.Math.Clamp(this.player.x + dx / length * Math.min(speed,12), 35, mapWidth - 35);
          const nextY = Phaser.Math.Clamp(this.player.y + dy / length * Math.min(speed,12), 50, mapHeight - 50);
          if (!blocked(nextX, this.player.y)) this.player.x = nextX;
          if (!blocked(this.player.x, nextY)) this.player.y = nextY;

          this.player.setDepth(this.player.y);
          this.accessoryArt.clear().setDepth(this.player.y+1);
          const accessory=accessories.find(a=>a.name===accessoryRef.current);
          if(accessory && form==="human"){
            const x=this.player.x,y=this.player.y-this.player.displayHeight+10;
            this.accessoryArt.fillStyle(accessory.color);
            if(accessory.name.endsWith("Crown")){
              this.accessoryArt.fillRect(x-11,y-7,22,8);
              for(const offset of [-8,0,8]) this.accessoryArt.fillTriangle(x+offset-4,y-7,x+offset+4,y-7,x+offset,y-15);
            }else if(accessory.name.endsWith("Hat")){
              this.accessoryArt.fillRect(x-15,y-3,30,5);
              this.accessoryArt.fillTriangle(x-10,y-3,x+10,y-3,x,y-19);
            }else if(accessory.name.endsWith("Glasses")){
              this.accessoryArt.lineStyle(2,accessory.color);
              this.accessoryArt.strokeRect(x-11,y+8,9,6);
              this.accessoryArt.strokeRect(x+2,y+8,9,6);
              this.accessoryArt.lineBetween(x-2,y+10,x+2,y+10);
            }else if(accessory.name.endsWith("Clip")){
              this.accessoryArt.fillRect(x+5,y-3,9,4);
              this.accessoryArt.fillCircle(x+9,y-4,4);
            }else if(accessory.name.endsWith("Headband")){
              this.accessoryArt.fillRect(x-13,y-5,26,4);
            }else{
              this.accessoryArt.fillTriangle(x,y,x-12,y-7,x-12,y+7);
              this.accessoryArt.fillTriangle(x,y,x+12,y-7,x+12,y+7);
              this.accessoryArt.fillCircle(x,y,4);
            }
          }
          this.playerShadow.setPosition(this.player.x, this.player.y - 3).setDepth(this.player.y - 1);
          const walking=!!(dx||dy);
          const stride=running?60:85;
          if(walking&&_time-this.lastStepSound>(running?220:320)){this.lastStepSound=_time;tone(95+Math.random()*35,.075,.035,"triangle");}
          this.player.setAngle(walking ? Math.sin(_time / stride) * (running?3:2) : 0);
          const baseScale=(form==="cat"?55:72)/this.player.height;
          this.player.setScale(baseScale*(walking?1+Math.sin(_time/stride)*0.025:1),baseScale*(walking?1+Math.cos(_time/stride)*0.035:1+Math.sin(_time/700)*0.012));

          if (dx < 0) this.player.setFlipX(true);
          if (dx > 0) this.player.setFlipX(false);
          for(const neck of [false,true]){
            const adornment=neck?this.animalNeckAdornment:this.animalAdornment;
            if(!adornment)continue;
            const selected=equippedAnimal(kingdomProgressRef.current,neck);const index=selected==="medal"?7:animalBoutique.findIndex(item=>item.id===selected);
            adornment.setVisible(index>=0);
            if(index>=0)adornment.setTexture("animal-accessory-"+index).setDisplaySize(neck?20:27,neck?20:27).setPosition(this.player.x,this.player.y-this.player.displayHeight*(neck?.48:.91)).setDepth(this.player.depth+(neck?.02:.01)).setFlipX(this.player.flipX).setAngle(this.player.angle);
          }

          const nearest = currentNPCs
            .map((npc) => ({
              npc,
              distance: Phaser.Math.Distance.Between(
                this.player.x,
                this.player.y,
                npc.x,
                npc.y
              ),
            }))
            .sort((a, b) => a.distance - b.distance)[0];

          const npc =
            nearest && nearest.distance < 85
              ? nearest.npc
              : undefined;

          const nearbyPlace = places.find((marker) => placeAvailable(marker) && Phaser.Math.Distance.Between(this.player.x, this.player.y, marker.x, marker.y) < 55);
          const hint = nearbyPlace ? `Interact: ${nearbyPlace.name}` : npc
            ? `Talk to ${npc.name}`
            : "";

          if (hint !== this.lastNearby) {
            this.lastNearby = hint;
            setNearby(hint);
          }

          const interacting = Phaser.Input.Keyboard.JustDown(this.keys.E)||touchAction.current;
          touchAction.current=false;
          if(this.destinationNPC && Math.hypot(this.player.x-this.destinationNPC.x,this.player.y-this.destinationNPC.y)<=75){
            const target=this.destinationNPC;this.destinationNPC=null;this.destinationPlace=null;this.destination=null;this.waypoints=[];dialogueOpen.current=true;setActiveNPC(target);setMessage("");tone(660,.18,.07,"triangle");return;
          }
          if (nearbyPlace && (interacting || this.destinationPlace === nearbyPlace)) {
            this.destinationPlace = null;
            dialogueOpen.current = true;
            this.destination = null;
            this.destinationNPC=null;
            this.waypoints=[];
            setPlace(nearbyPlace);
          } else if (npc && interacting) {
            dialogueOpen.current = true;
            setActiveNPC(npc);
            setMessage("");
          }
        }
      }

      game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: container.current,
        width: 960,
        height: 600,
        pixelArt: true,
        backgroundColor: "#29283d",
        scale: {
          mode: Phaser.Scale.RESIZE,
          autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        scene: BirthdayScene,
      });
    }

    setNearby("");
    startGame();

    return () => {
      cancelled = true;
      game?.destroy(true);
    };
  }, [world, form, loaded, party, room, equippedOutfit, progress.dinosaurMount, progress.dinosaurForm]);

  function dismissPlace() {
    setBaking(null);
    setFishing("idle");
    setBrewSelection([]);
    setBrewResult("");
    setDinoEncounter(null);
    setDinoResult("");
    setFair(null);
    dialogueOpen.current = false;
    setPlace(null);
  }

  function enterRoom(nextRoom: Room) {
    if (room === "town" && place) townReturn.current = { ...place, y: Math.min(place.y + 60, 1140) };
    dismissPlace();
    setRoom(nextRoom);
  }

  function giveSocialGift(npc:NPC,item:string) {
    const key=relationshipKey(npc);
    const favorite = npc.guest ? (["Happy","Shy","Quiet"].includes(npc.personality ?? "Happy") ? "Flower Bouquet" : "Wrapped Gift") : npc.name==="Lily" ? "Flower Bouquet" : null;
    const preferred = item===favorite;
    const points=preferred ? 30 : 20;
    setProgress(p=>{
      const index=p.inventory.indexOf(item);
      if(index<0 || (p.relationships?.[key]??0)>=100)return p;
      return {...p,inventory:p.inventory.filter((_,i)=>i!==index),relationships:{...p.relationships,[key]:Math.min(100,(p.relationships?.[key]??0)+points)}};
    });
    setMessage(preferred ? (item==="Flower Bouquet" ? "Flowers! My favorite. Thank you so much!" : "A surprise just for me? You know me so well!") : "That's so thoughtful of you. Thank you!");
  }

  function finishRegionalFinale(ending:typeof regionalFinales[number]){
    setProgress(p=>p.completedEndings.includes(ending.id)?p:{...p,coins:p.coins+75,completedEndings:[...p.completedEndings,ending.id]});
    dismissPlace();
    setActiveEnding(ending);
    dialogueOpen.current=true;
  }

  function finishSecretFinale(ending: typeof secretFinales[number]) {
    if(progress.personalQuests?.[ending.host]!=="complete")return;
    setProgress(p=>p.personalQuests?.[ending.host]!=="complete"||p.completedEndings.includes(ending.id)?p:{...p,coins:p.coins+75,completedEndings:[...p.completedEndings,ending.id]});
    closeDialogue();
    setActiveEnding(ending);
    dialogueOpen.current=true;
  }

  function lightLantern() {
    setProgress((previous) => previous.lantern === "found" ? { ...previous, lantern: "lit" } : previous);
    setMessage("Theo lights the lantern. Its glow leans toward the woods. Try following it after dark.");
  }

  function receiveGift() {
    if (progress.giftReceived) {
      setMessage("I already gave you your gift!");
      return;
    }

    setProgress((p) =>
      p.giftReceived
        ? p
        : {
            ...p,
            coins: p.coins + 100,
            giftReceived: true,
          }
    );

    setMessage("Happy birthday! You received 100 BC!");
  }

  function receiveLetter() {
    if (inventory.includes("Mysterious Letter")) {
      setMessage("You already have the letter.");
      return;
    }

    setProgress((p) => ({
      ...p,
      inventory: [...p.inventory, "Mysterious Letter"],
      mission: "Ask Oliver about the mysterious letter",
    }));

    setMessage(
      "I found this strange letter near the forest. Ask Oliver about it."
    );
  }

  function unlockShop() {
    if (!inventory.includes("Mysterious Letter")) return;

    setProgress((p) => ({
      ...p,
      shopUnlocked: true,
      mission: p.shopUnlocked
        ? p.mission
        : "Visit The Enchanted Cauldron",
    }));

    setMessage(
      "This letter belongs to the witches. Visit their magical shop!"
    );
  }

  function unlockSecrets() {
    if (!shopUnlocked) return;

    setProgress((p) => ({
      ...p,
      secretUnlocked: true,
    }));

    setMessage(
      "The witches sell forbidden magical objects. Ask them about their secret catalogue."
    );
  }

  function buyPotion(potion: Potion) {
    if (
      !shopUnlocked ||
      (potion.name==="Anime Elixir"&&(progress.friendshipMemories??[]).includes("anime-awakening")) ||
      coins < potion.price ||
      inventory.includes(potion.name) ||
      (potion.secret && !secretUnlocked)
    ) return;

    setProgress((p) => {
      if (
        !p.shopUnlocked || (potion.secret&&!p.secretUnlocked) || (potion.name==="Anime Elixir"&&(p.friendshipMemories??[]).includes("anime-awakening")) || p.coins < potion.price ||
        p.inventory.includes(potion.name)
      ) return p;

      return {
        ...p,
        coins: p.coins - potion.price,
        inventory: [...p.inventory, potion.name],
      };
    });

    setMessage(`You purchased ${potion.name}!`);
  }

  function magicRank(memories: readonly string[] = []) {
  const xp = new Set(memories.filter(k=>k.startsWith("anime-element:"))).size*25 + new Set(memories.filter(k=>k.startsWith("guardian-victory:"))).size*100 + (memories.includes("anime-training-victory")?50:0);
  const level = xp>=800?5:xp>=550?4:xp>=300?3:xp>=100?2:1;
  return {xp,level,title:["","Star Apprentice","Spell Weaver","Elemental Knight","Astral Champion","Star Guardian"][level],mana:100+(level-1)*10,bonus:(level-1)*3};
}

function usePotion(item: string) {
    if (!inventory.includes(item)) return;

    if (item === "Anime Elixir") {
      if ((progress.friendshipMemories??[]).includes("anime-awakening")) {setNotice("Your star magic is already awakened.");return;}
      if (!window.confirm("Drink Anime Elixir and awaken your star magic?")) return;
      closeDialogue();setShowInventory(false);
      setProgress(p=>!p.inventory.includes(item)||(p.friendshipMemories??[]).includes("anime-awakening")?p:{...p,inventory:p.inventory.filter(i=>i!==item),friendshipMemories:[...(p.friendshipMemories??[]),"anime-awakening"],mission:"Speak to Hazel about your star magic"});
      setNotice("Star magic awakened! Speak to Hazel to begin your adventure.");
      return;
    }

    if (item === "Animal Potion") {
      if (form === "cat") {
        setNotice("You are already a cat!");
        return;
      }

      if (!window.confirm("Drink Animal Potion?")) return;

      closeDialogue();
      setShowInventory(false);
      setTransforming(true);

      setProgress((p) => ({
        ...p,
        form: "cat",
        dinosaurForm: false,
        inventory: p.inventory.filter(
          (i) => i !== item
        ),
        mission: "Talk to Salem about the animal kingdom",
      }));

      setNotice(
        "You have become a cat! You can now speak to animals."
      );

      return;
    }

    if (item === "Reversal Potion") {
      if (form === "human") {
        setNotice("You are already human.");
        return;
      }

      if (!window.confirm("Return to human form?")) return;

      closeDialogue();
      setShowInventory(false);
      setTransforming(true);

      setProgress((p) => ({
        ...p,
        form: "human",
        world: "town",
        inventory: p.inventory.filter(
          (i) => i !== item
        ),
        mission: "Explore the town",
      }));

      setNotice("You are human again.");
      return;
    }

    setNotice(
      "This magical adventure is coming in a future update."
    );
  }

  function enterAnimalKingdom() {
    if (form !== "cat") {
      setMessage(
        "Only animals can enter the secret kingdom."
      );
      return;
    }

    closeDialogue();

    setProgress((p) => ({
      ...p,
      world: "animal",
      mission: "Meet the inhabitants of the animal kingdom",
    }));

    setNotice("Welcome to the Animal Kingdom!");
  }

  function returnToTown() {
    closeDialogue();

    setProgress((p) => ({
      ...p,
      world: "town",
      mission: "Explore the town",
    }));
  }

  function befriendAnimal(name: string) {
    if (friends.includes(name)) {
      setMessage("I'm so happy we're friends!");
      return;
    }

    setProgress((p) => {
      if (p.friends.includes(name)) return p;

      const newFriends = [...p.friends, name];

      return {
        ...p,
        friends: newFriends,
        coins: p.coins + 50,
        mission:
          newFriends.length >= 5
            ? "Speak to King Leon"
            : `Make animal friends (${newFriends.length}/5)`,
      };
    });

    setMessage(
      "We're friends now! Here are 50 Birthday Coins."
    );
  }

  const canReturnHuman = friends.includes("Nora");
  const canStayAnimal = friends.includes("Mina");

  function finishStory(id: string) {
    const ending = endings.find((e) => e.id === id);

    if (!ending || world !== "animal") return;
    if (id === "a-human-again" && !canReturnHuman) return;
    if (id === "my-little-animal-life" && !canStayAnimal) return;

    if (
      id === "king-of-the-animals" &&
      !kingdomQuestSpots.every(t=>friends.includes(t.owner))
    ) return;

    closeDialogue();
    setShowInventory(false);
    setShowAlbum(false);

    setProgress((p) => ({
      ...p,
      completedEndings: Array.from(
        new Set([...p.completedEndings, id])
      ),
      form: id === "a-human-again" ? "human" : "cat",
      world: id === "a-human-again" ? "town" : "animal",
      mission: "Story completed!",
    }));

    setActiveEnding(ending);
    dialogueOpen.current = true;
  }

  function closeEnding() {
    setActiveEnding(null);
    dialogueOpen.current = false;
  }

  function restartAdventure() {
    if (
      !window.confirm(
        "Start a new adventure? Your ending collection will be preserved."
      )
    ) return;

    closeDialogue();
    setActiveEnding(null);
    setShowInventory(false);
    setShowAlbum(false);
    setNotice("");
    setPlace(null);
    setRoom("town");

    setProgress((p) => ({
      ...initialProgress,
      completedEndings: p.completedEndings,
      birthdayClaimedYear: p.birthdayClaimedYear,
      birthdayPreparations: p.birthdayPreparations,
      birthdayKeepsakes: p.birthdayKeepsakes,
      birthdaySurpriseYears: p.birthdaySurpriseYears,
      animalRoyalFestivalMemory: p.animalRoyalFestivalMemory||p.animalRoyalFestival,
      explorerClaims: p.explorerClaims,
      passportRegions: lifetimeRegions(p),
    }));
  }

  const buttonClass =
    "rounded-md border border-[#d9ad83]/40 bg-[#453249] px-2.5 py-1.5 font-semibold text-[#fff0d4] transition-colors hover:bg-[#654867] focus-visible:outline-2 focus-visible:outline-[#f5d5a3] disabled:opacity-40";

  const optionClass =
    "rounded border border-[#78627e] bg-[#40354c] p-3 text-left hover:bg-[#51435f] disabled:opacity-40";

  const townStory = world === "town" && activeNPC && !activeNPC.guest
    ? townStories.find((story) => story.host === activeNPC.name)
    : undefined;

  const decisions = progress.storyDecisions ?? {};
  const currentDecision = townStory ? decisions[townStory.host] : undefined;
  const preparedEnding = townStory?.endings.find((ending) => ending.id === currentDecision?.endingId);
  const pendingTasks = townStories.flatMap((story) => {
    const decision = decisions[story.host];
    const task = decision && storyTasks[decision.endingId];
    return task && !decision.prepared ? [{ story, endingId: decision.endingId, task }] : [];
  });
  const activeTasks = activeNPC && !activeNPC.guest && world === "town"
    ? pendingTasks.filter(({ task }) => task[0] === activeNPC.name)
    : [];

  function chooseStoryPath(story: TownStory, endingId: string) {
    setProgress((previous) => ({
      ...previous,
      storyDecisions: { ...previous.storyDecisions, [story.host]: { endingId, prepared: false } },
    }));
  }

  function prepareStoryEnding(story: TownStory, endingId: string, result: string) {
    setProgress((previous) => {
      const decision = previous.storyDecisions?.[story.host];
      if (decision?.endingId !== endingId || decision.prepared) return previous;
      return { ...previous, storyDecisions: { ...previous.storyDecisions, [story.host]: { endingId, prepared: true } } };
    });
    setMessage(result);
  }

  function finishTownStory(story: TownStory, ending: Ending) {
    if (!currentDecision?.prepared || currentDecision.endingId !== ending.id) return;
    closeDialogue();
    setProgress((previous) => {
      const storyDecisions = { ...previous.storyDecisions };
      delete storyDecisions[story.host];
      const unlocked = previous.completedEndings.includes(ending.id);
      return {
        ...previous,
        storyDecisions,
        dramaReputation: story.host === "Hazel" && !unlocked ? Math.max(-100,Math.min(100,(previous.dramaReputation??0)+({"the-lost-twin":-15,"the-confession":10,"the-grand-finale":5,"the-secret-director":15,"the-second-chance":25} as Record<string,number>)[ending.id])) : previous.dramaReputation,
        coins: previous.coins + (unlocked ? 0 : 75),
        completedEndings: unlocked ? previous.completedEndings : [...previous.completedEndings, ending.id],
      };
    });
    setActiveEnding(ending);
    dialogueOpen.current = true;
  }


  const animalGreetings: Record<string, string> = {
    Mina: "Hello! Would you like to join our birthday picnic?",
    Bruno: "The forest is full of wonderful adventures.",
    Pipo: "I collect shiny things and delicious acorns!",
    Nora: "Wisdom and kindness make a wonderful ruler.",
    Milo: "A new friend! This is the best day ever!",
    "King Leon": "Welcome, traveler. What future will you choose?",
  };

  return (
    <main ref={stage} className="fixed inset-0 isolate overflow-hidden bg-[#171222] text-[#f5d5a3]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#3a2947,#171222_77%)]" />
      <div className="relative h-full w-full">

        <header className="pointer-events-none absolute left-3 top-3 z-10 max-sm:hidden rounded-xl border border-[#d9ad83]/45 bg-[#21192e]/90 px-3 py-2 shadow-lg backdrop-blur-sm sm:left-5 sm:top-5 sm:px-3 sm:py-1.5">
        <h1 className="font-serif text-lg font-semibold tracking-wide sm:text-lg">
          Birthday World
        </h1>

        <p className="text-xs text-[#e0c5cc] sm:text-sm">
          {world === "animal"
            ? "The Animal Kingdom"
            : room === "town" ? "Birthday Town" : room === "home" ? "Your Home" : room === "bakery" ? "Lily’s Bakery" : room === "magic" ? "The Enchanted Cauldron" : room === "market" ? "Birthday Market" : room === "library" ? "Village Library" : room === "florist" ? "Flower Shop" : room === "prehistoric" ? "Dinosaur Valley" : room === "astral" ? "The Astral Kingdom" : room === "academy" ? "Astral Academy" : room === "hall" ? "Town Hall" : room==="farm" ? "Birthday Farm" : room==="forgotten" ? "The Forgotten Village" : room==="mushroom" ? "Mushroom Forest" : room==="mountain" ? "Crystal Mountain" : room==="beach" ? "Secret Beach" : "The Lantern Woods"}
          {world === "town" && <span className="ml-2 text-xs">· {night ? "Night" : "Day"}</span>}
        </p>

        </header>
        <div className="absolute left-3 top-16 z-20 flex flex-wrap items-center gap-2 max-sm:top-14 rounded-lg bg-[#21192e]/90 px-2 py-1 text-xs sm:left-5 sm:top-20"><button onClick={()=>void toggleAudio()} aria-pressed={audioOn} className="rounded border border-[#d9ad83]/50 px-2 py-1">{audioOn?"Sound on":"Sound off"}</button><button className="rounded border border-[#d9ad83]/50 px-2 py-1" onClick={()=>setShowAudio(v=>!v)}>Volume</button>{showAudio&&<div className="grid gap-2"><label>Music {musicVolume}% <input aria-label="Music volume" type="range" min="0" max="100" value={musicVolume} onChange={e=>setMusicVolume(Number(e.target.value))} className="w-24 accent-[#d9ad83]"/></label><label>Effects {volume}% <input aria-label="Effects volume" type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))} className="w-24 accent-[#d9ad83]"/></label></div>}</div>

        {party && birthdayCountdown !== null && birthdayYear === null && <div className="absolute bottom-16 left-3 z-10 rounded-xl border border-[#d9ad83]/45 bg-[#21192e]/95 px-3 py-2 text-xs shadow-lg"><p className="font-bold">Birthday countdown · {birthdayCountdown} {birthdayCountdown===1?"day":"days"}</p><p>{birthdayCountdown<=7?"Your birthday is almost here!":birthdayCountdown<=30?"The celebration is getting closer.":"Explore and enjoy Birthday World!"}</p>{preparationOpen&&<details className="mt-1 max-w-56"><summary className="cursor-pointer font-bold">Party preparations · {preparationTasks.filter(t=>prepared.includes(t.name)).length}/3</summary>{preparationTasks.map(t=><p key={t.name}>{prepared.includes(t.name)?"✓ ":"○ "}{t.task} · {t.name}</p>)}</details>}</div>}
        {party && birthdayYear !== null && (
          <section className="absolute bottom-16 left-3 z-10 max-h-[50dvh] w-[calc(100%-1.5rem)] max-w-sm overflow-auto rounded-xl border border-[#d9ad83]/45 bg-[#21192e]/95 p-3 text-sm shadow-lg">
            <p className="font-bold">{birthdayYear !== null ? `Happy birthday, ${party.name}!` : `Welcome, ${party.name}!`}</p>
            {birthdayYear !== null && (
              <>
                <button className={`${buttonClass} mt-2`} onClick={() => setPartyOpen((open) => !open)} aria-expanded={partyOpen}>
                  {partyOpen ? "Close birthday party" : "Join your birthday party"}
                </button>
                {partyOpen && <div className="mt-3 space-y-2 rounded bg-[#40354c] p-4">
                  {surpriseReady&&!surpriseSeen&&<div className="rounded-lg border border-[#e5bd83] p-3"><p>Someone left a mysterious invitation for you. Your friends are waiting!</p><button className={buttonClass} onClick={()=>{const now=new Date();if(!party||birthdayYear!==now.getFullYear()||birthdayDays(party.birthday,now)!==0)return;setProgress(p=>{if((p.birthdaySurpriseYears??[]).includes(birthdayYear)||!preparationTasks.every(t=>(p.birthdayPreparations?.[String(birthdayYear)]??[]).includes(t.name)))return p;return {...p,birthdaySurpriseYears:[...(p.birthdaySurpriseYears??[]),birthdayYear]};});tone(880,.2,.08);}}>Open the mysterious invitation</button></div>}
                  {surpriseSeen&&<div role="status" className="rounded-lg border border-[#e5bd83] bg-[#654867] p-3 motion-safe:animate-pulse"><h2 className="text-xl font-bold">Surprise!</h2><p>Lily, Oliver and Grandma Rose planned a special celebration just for you. Happy birthday!</p></div>}
                  <button className={buttonClass} onClick={()=>{setBirthdayScene(0);tone(523,.2,.06);}}>Watch birthday celebration</button>
                  {birthdayScene!==null&&<section aria-label="Birthday celebration" className="relative overflow-hidden rounded-xl border border-[#e5bd83] bg-gradient-to-b from-[#49354b] to-[#21192e] p-4 text-center">
                    <button className="mb-2 text-xs underline" onClick={()=>setBirthdayScene(null)}>Skip celebration</button>
                    <p className="text-xs text-[#e5bd83]">Birthday celebration · {birthdayScene+1}/4</p>
                    <img key={birthdayScene} src={["/assets/cinematics/birthday-arrival.webp","/assets/cinematics/birthday-cake.webp","/assets/cinematics/birthday-wish.webp","/assets/cinematics/birthday-finale.webp"][birthdayScene]} alt={["Friends gathering in Birthday Town","Friends presenting a strawberry birthday cake","A birthday wish by candlelight","Friends celebrating together"][birthdayScene]} width={828} height={463} className="my-3 mx-auto h-auto w-full max-w-3xl rounded-lg object-contain" />
                    <h3 className="font-serif text-xl">{["Your friends are here!","A cake made for you","Close your eyes","Happy birthday, "+party.name+"!"][birthdayScene]}</h3>
                    <p className="my-2">{[party.guestNames.length?party.guestNames.join(", ")+" are here to celebrate.":"Birthday Town is celebrating with you.","Lily brings a beautiful birthday cake.","Take a moment to make your wish.","May your next adventure be filled with joy."][birthdayScene]}</p>
                    <button className={buttonClass} onClick={()=>{if(birthdayScene===3){setBirthdayScene(null);return;}setBirthdayScene(birthdayScene+1);tone([659,784,1047][birthdayScene],.3,.07);}}>{["Continue","Make a wish","Blow out the candles","Finish celebration"][birthdayScene]}</button>
                  </section>}
                  <h2 className="text-xl font-bold">The candles are lit!</h2>
                  <p>Birthday Town has baked a cake just for you. Close your eyes and make a wish.</p>
                  {party.guestNames.length > 0 && <p>{party.guestNames.join(", ")} came to celebrate with you.</p>}
                  {birthdayClaimed ? <p>Your birthday gift has been opened.</p> : (
                    <button className={buttonClass} onClick={() => setProgress((previous) =>
                      previous.birthdayClaimedYear === birthdayYear ? previous : { ...previous, coins: previous.coins + 200, birthdayClaimedYear: birthdayYear }
                    )}>Make a wish and open your gift (+200 BC)</button>
                  )}
                </div>}
              </>
            )}
          </section>
        )}

        <div className="absolute right-3 top-3 z-10 flex max-w-[calc(100%-1.5rem)] flex-wrap items-center justify-end gap-1 rounded-xl border border-[#d9ad83]/45 bg-[#21192e]/95 p-1.5 text-xs shadow-lg sm:right-5 sm:top-5 sm:gap-2 sm:p-2 sm:text-sm">

          <span className="font-bold">🪙 {coins} BC</span>
          <span title="Energy for optional activities" className="flex items-center gap-1"><span>Energy {energy}%</span><span className="h-2 w-12 overflow-hidden rounded-full bg-white/20"><span className="block h-full rounded-full bg-[#a8d49b]" style={{width:`${energy}%`}} /></span></span>

          <span className="hidden sm:inline">{form === "cat" ? "🐱 Cat" : progress.dinosaurForm ? "🦕 "+(valleySpecies.find(d=>d.id===progress.dinosaurSpecies)?.name??"T-Rex") : "Human"}</span>

          <button className="rounded border border-[#d9ad83]/50 px-3 py-2" aria-expanded={showHudMenu} onClick={()=>setShowHudMenu(v=>!v)}>{showHudMenu?"Hide menu":"Menu"}</button>
          {showHudMenu && <div className="basis-full flex flex-wrap justify-end gap-1">
          <button
            className={buttonClass}
            onClick={() => {
              setShowHudMenu(false);setShowMap(false);
              setShowJournal(false);
              setShowInventory(!showInventory);
              setShowAlbum(false);
            }}
          >
            Inventory ({inventory.length})
          </button>

          <button
            className={buttonClass}
            onClick={() => {
              setShowHudMenu(false);setShowMap(false);
              setShowJournal(false);
              setShowAlbum(!showAlbum);
              setShowInventory(false);
            }}
          >
            Endings ({completedEndings.length}/{allEndings.length})
          </button>

          <button className={buttonClass} onClick={()=>{setShowInventory(false);setShowAlbum(false);setShowHudMenu(false);setShowMap(false);setShowJournal(v=>!v);}}>Journal</button>
          <button className={buttonClass} onClick={()=>{setShowInventory(false);setShowAlbum(false);setShowJournal(false);setShowHudMenu(false);setMapRegion(world==="animal"?"animal":["forest","mountain","beach","farm","mushroom","forgotten","academy","astral","prehistoric"].includes(room)?room:"town");setShowMap(v=>!v);}}>Map</button>
          {fullscreenAvailable && <button type="button" className={buttonClass} onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"} title={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
            {fullscreen ? "↙" : "⛶"}
          </button>}
          </div>}
        </div>

        {notice && (
          <div className="absolute left-1/2 top-28 z-40 flex w-[min(90%,28rem)] -translate-x-1/2 items-center justify-between gap-3 rounded-xl border border-[#d9ad83]/60 bg-[#32253e] p-3 shadow-xl">

            <p>{notice}</p>

            <button aria-label="Dismiss notice" onClick={() => setNotice("")}>
              ✕
            </button>

          </div>
        )}

        {showMap && <div className="absolute inset-x-3 top-28 bottom-16 z-20 mx-auto max-w-3xl overflow-auto rounded-xl border border-[#d9ad83]/60 bg-[#21192e]/95 p-4 shadow-2xl">
          <div className="flex items-center justify-between"><h2 className="font-serif text-2xl">World Map</h2><button className={buttonClass} onClick={()=>setShowMap(false)}>Close</button></div>
          <svg viewBox="0 0 340 365" className="mx-auto max-h-[45vh] w-full rounded-xl bg-[#30473e]" aria-label="World region connections">
            <g stroke="#d1b58a" strokeWidth="4" fill="none" strokeLinecap="round"><path d="M170 145L170 75L260 40M170 145L65 205M170 145L260 220M170 75L65 40L65 105M170 145L170 245M170 145L275 115L275 165M170 145L65 310"/></g>
            {[
              {id:"town",x:170,y:145,label:"Town"},{id:"forest",x:170,y:75,label:"Woods"},{id:"mountain",x:260,y:40,label:"Mountain"},{id:"beach",x:65,y:205,label:"Beach"},{id:"farm",x:260,y:220,label:"Farm"},{id:"mushroom",x:65,y:40,label:"Mushrooms"},{id:"forgotten",x:65,y:105,label:"Lost Village"},{id:"animal",x:170,y:245,label:"Animal Realm"},{id:"academy",x:275,y:115,label:"Academy"},{id:"astral",x:275,y:165,label:"Astral Realm"},{id:"prehistoric",x:65,y:310,label:"Dinosaur Valley"}
            ].map(n=><g key={n.id}><circle cx={n.x} cy={n.y} r={mapRegion===n.id?15:11} fill={n.id==="forgotten"&&!progress.mushroomChoice?"#797980":"#c4a77d"} stroke={currentDiscovery===n.id?"#e9f7a3":(progress.discoveredRegions??[]).includes(n.id)?"#a8d49b":"#ead9bd"} strokeWidth="3"/><text x={n.x} y={n.y+26} textAnchor="middle" fontSize="10" fill="#fff1d5">{n.label}</text></g>)}
          </svg>
          <p className="mt-2 text-xs">Regions discovered: {discoveredCount}/{discoveryRegions.length} · Green outline: visited · Bright outline: current region</p>
          <div className="my-3 flex flex-wrap gap-2">{["town","forest","mountain","beach","farm","mushroom","forgotten","animal","academy","astral","prehistoric"].map(id=><button key={id} className={buttonClass} aria-pressed={mapRegion===id} onClick={()=>setMapRegion(id)}>{({forgotten:"Lost Village",animal:"Animal Kingdom",academy:"Astral Academy",astral:"Astral Kingdom",prehistoric:"Dinosaur Valley"} as Record<string,string>)[id]??id}</button>)}</div>
          <div className="rounded-xl bg-[#40354c] p-3"><p className="font-bold capitalize">{({forgotten:"Lost Village",animal:"Animal Kingdom",academy:"Astral Academy",astral:"Astral Kingdom",prehistoric:"Dinosaur Valley"} as Record<string,string>)[mapRegion]??mapRegion}</p><p>{({town:"Explore the village and its shops.",forest:"Enter from Forest Trail in town.",mountain:"Follow the mountain trail at the forest sign.",beach:"Follow the coastal path at Lake Dock.",farm:"Visit from Birthday Market.",mushroom:"Follow the glowing trail at the forest sign.",forgotten:progress.mushroomChoice?"Enter through the Fairy Ring.":"Locked: complete the Fairy Ring quest.",animal:form==="cat"?"Find the secret kingdom entrance in animal form.":"Transform into a cat to enter the secret kingdom.",academy:(progress.friendshipMemories??[]).includes("anime-training")?"Enter through the Story Archive in the library.":"Locked: complete anime training first.",astral:["fire","water","nature","light","ice","shadow"].every(id=>(progress.friendshipMemories??[]).includes("guardian-victory:"+id))?"Open the portal at the Star Observatory.":"Locked: defeat all six elemental guardians.",prehistoric:progress.archiveRead?"Follow the ancient fossil map at the Story Archive.":"Locked: read the Story Archive first."} as Record<string,string>)[mapRegion]??"Return to town to explore the surrounding regions."}</p></div>
          </div>}
        {showJournal && <div className="absolute inset-x-3 top-28 bottom-16 z-20 mx-auto max-w-3xl overflow-auto rounded-xl border border-[#d9ad83]/60 bg-[#21192e]/95 p-4 shadow-2xl sm:p-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-serif text-2xl">Adventure Journal</h2><button className={buttonClass} onClick={()=>setShowJournal(false)}>Close</button></div>
          {[
            {title:"The Lantern Woods",hint:"Read the library archive and find the forest treasure.",count:progress.forestChestOpened?1:0,total:1,choice:progress.forestWish},
            {title:"The Forgotten Invitation",hint:"Visit Secret Beach from Lake Dock.",count:progress.beachShells?.length??0,total:3,choice:progress.beachWish},
            {title:"The Crystal Guardian",hint:"Follow the mountain trail from the forest sign.",count:progress.mountainCrystals?.length??0,total:2,choice:progress.mountainVow},
            {title:"The Forgotten Fairy Ring",hint:"Follow the glowing mushroom trail.",count:progress.mushroomFinds?.length??0,total:2,choice:progress.mushroomChoice},
            {title:"The Birthday That Never Happened",hint:"Complete the fairy ring to unlock the forgotten road.",count:progress.forgottenClues?.length??0,total:2,choice:progress.forgottenChoice}
          ].map(q=><section key={q.title} className="mb-3 rounded-xl border border-[#d9ad83]/30 bg-[#40354c] p-3"><h3 className="font-bold">{q.title}</h3><p className="text-sm">{q.hint}</p><p>{q.choice?"Completed — "+q.choice:q.count===q.total?"Ready for your decision":q.count+" / "+q.total+" discoveries"}</p><div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-[#a8d49b]" style={{width:(q.count/q.total*100)+"%"}}/></div></section>)}
          <section className="mb-3 rounded-xl border border-[#d9ad83]/30 bg-[#40354c] p-3"><h3 className="font-bold">World Discovery</h3><p>{discoveredCount} / {discoveryRegions.length} regions visited</p><progress className="my-2 w-full" value={discoveredCount} max={discoveryRegions.length}/><div className="grid gap-1 sm:grid-cols-2">{discoveryRegions.map(r=><button key={r.id} className={buttonClass} onClick={()=>{setShowJournal(false);setMapRegion(r.id);setShowMap(true);}}>{r.name} · {(progress.discoveredRegions??[]).includes(r.id)?"Visited":"Not visited"}</button>)}</div></section>
          <section className="mb-3 rounded-xl border border-[#d9ad83]/30 bg-[#40354c] p-3"><h3 className="font-bold">Explorer Achievements</h3><p className="text-xs">Titles are permanent. Each reward can be claimed once per profile.</p>{explorerMilestones.map(m=>{const claimed=(progress.explorerClaims??[]).includes(m.count);return <div key={m.count} className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#d9ad83]/30 pt-2"><div><p className="font-semibold">{m.title}</p><p className="text-xs">{m.count} regions · {m.reward} BC</p></div><button className={buttonClass} disabled={claimed||passportCount<m.count} onClick={()=>setProgress(p=>claimExplorer(p,m.count))}>{claimed?"Collected":passportCount>=m.count?"Claim reward":"Locked"}</button></div>})}</section>
          <details className="mb-3 rounded-xl border border-[#d9ad83]/60 bg-[#594337] p-3"><summary className="cursor-pointer font-serif text-lg">Explorer Passport · {passportCount}/{discoveryRegions.length}</summary><div className="mt-3 rounded-lg bg-[#f3dfb5] p-3 text-[#49362d]"><h3 className="text-center font-serif text-xl">Birthday World Passport</h3><p className="text-center text-xs">{Math.round(passportCount/discoveryRegions.length*100)}% of the world discovered · Lifetime collection</p>{passportCount===discoveryRegions.length&&<p className="my-2 rounded-lg border border-[#92704e] p-2 text-center font-bold">✦ Complete Passport · All regions discovered ✦</p>}<div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">{discoveryRegions.map((r,index)=>{const visited=passportRegions.has(r.id);return <div key={r.id} className={"flex min-h-24 flex-col items-center justify-center rounded-lg border-2 border-dashed p-2 text-center "+(visited?"border-[#92704e] bg-[#e9cfa0]":"border-[#c6b48f] opacity-60")}>{visited?<span aria-hidden="true" className="block h-12 w-12 [image-rendering:pixelated]" style={{backgroundImage:"url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAwBAMAAABTZWEsAAAAMFBMVEX01aYCAgNYMSvXrY9gVCqslXEuIiJkWFeYalzx6tmaWSgQCw6vnpXWn2tXMFxnUJap9n9zAAAAEHRSTlP+A/z+/f7m/v/+/6T+/v//fi9bqgAABTpJREFUeNo9j39sE3UAxd99v9e7Xq+/GR1hgrdujA2ZHKJxgMCGCygotMAag0DKkEGUmI4Uhih4Y4NNEvDCInow8Zz8XECvI86oYAaaBRGWQ/kVAnMjxJklsDIIbKV0/mHW98/75+Xz3qM+eXqt83oW40RgR0fNyO4RqcCOjgdjGCfq3n3wz9vd9CUzZ2nu6huh/k5t2/6mx6F4p9y6vzcz1N85ctaVgv4Q8IGaOH6B51Cs6wBLEAcAnoCP/u8Av+zCn9YgSK5NBwm6AajAZPBRFoIaRI1yTNCOWzmlXPL7y5s4BRBUYO9iFgK0Ro6YNfHqr5ckYLbhUOiXFTAF0Fn8V8Cj6GMBDwEq11ulaQgit6xqHRB0a3G4+lxnjKooAARBYa0VBBDkbz/aVOcnQDzuOuDcQ00AAIucurm5502rKI3fAsv2PFFytbn6VIhhTAUAkewyz9oHryfaVQwA/chTu/+OeyIdj6CPVqaqyAOt0TTFfpk0NPP31kTzWBUuAQBPIRfB8QpLTljWrLGe+3bBmNDgJ4L5UaEUv98DqAmD0nO2hksXsaoZDptDl1e9CTaqE4RTriEAas51FN3AIZHBTglK4iaXqD+VfEdP/pZcsXtMg/xw7uCupzmFh7ENGRQypXKMpZBBEctQtamqipVeigClcgxcSUVGrJIwYmWFN1bJerjK8gyjMtMjZlf4YtmEIe7zfY37Phvr5vf1Hfh+3Dq4J9xr/GOcNy72PrtvX+9MN13dXnByZL4vdPlewU/rY70hf90BZ0HWnKuJAfviiwVkDlAMQWu0cigGIl09BBEA/FYCCXqXxBOCNkT6xtfOx8t3nKo0tBAj/q2ZMuieZHTZVp9V+I+ZyLVUWeTArerN7/fzoxjnwGbHox/WXnqad3eLLTXQmztAuiC2brxNYCRc+QwiKK5aGjV/Pg2zuWh0uU8CcCQiNRMpaPRsMBX71mrcuZ6/s7SUgQ2aFVw1oOPoDKufoAsm+AgHqfa1pQdnf06bCmQEZnMkrJNloxpvC9IeyBjca5H4B5aUfoeV6hO35BZYYKAZNl2abBzMdejRjQFj7iZSOLOTOYmJgESCQLGftc1rJqpOvgBLiFpV9cI3dXN42swJDkIIMdDJTcPA81I52bA8mdpaYA76rp1WEsbSLwd91okLEEaY1cEiPK8YwFU5PJul0dIIcogOmktkBrU3u9gkzqZ2nCKptpntiZDb6o73H07sfuuZsSR1G15ApoCRCW2q2oCYt0H7vVEVVmY4oFgpYhBLKryxEpYRKysymMoWT1ZJqy9WmeERS1q9sWzCwCeWGXM4yZMhFhkVouTJEpcZ8znJMyy6tiP3L2u+L5TTXnTSWujNm34x+9XLz3nzOjEs6bu+pgkHCZx3O3vu8RwkaJrKc8MEQBqqShB/kPY4nIigGhcuaJpsD6YDNZNcCu/fyNXACcRNsUazvK7hWJpATKUbg4wKE4jDrT8xk/h1qL4jvYCcgAJr4I35YUe/W5HVD0+sX6S0Bfj56QTVFXs9/IQCsM8CR3kMWBWQdMVyxWAWXpYEaQvsD8/IE5YDLUPxYiFNMJQpM6ifTF4FJGmbRTEiljKTjTDpF7RQBjvEEbvqkiG7uIa5VwJl0WI2XWE8ge0mg44jkfttuHl/85gfmywt8osT0xWrdCI5NnHiOAizHqi8HEYUiyKlGCYwUHbqSbO3KfVp5L7b1e1LLDleCiTbxWGCl8KkQCzTgsAUCxivHQELlWPpkVklFV6jhDDcyvcy3dktHjG71Rcr8aVf/AddBN2gGU2d9gAAAABJRU5ErkJggg==)",backgroundSize:"192px 144px",backgroundPosition:`${-(index%4)*48}px ${-Math.floor(index/4)*48}px`}}/>:<span className="font-serif text-2xl" aria-hidden="true">?</span>}<p className="text-xs font-bold">{r.name}</p><p className="text-xs">{visited?"Stamped":"Not visited"}</p></div>})}</div><h4 className="mt-3 font-bold">Explorer Titles</h4>{explorerMilestones.filter(m=>(progress.explorerClaims??[]).includes(m.count)).map(m=><p key={m.count} className="text-sm">✦ {m.title}</p>)}{!(progress.explorerClaims??[]).length&&<p className="text-xs">Explore regions and claim achievements to earn titles.</p>}</div></details>
          <h3 className="mb-2 mt-4 font-serif text-lg">Alternative Adventures</h3>
          {[
            {id:"animal",title:"Animal Kingdom",unlocked:form==="cat"||world==="animal",count:kingdomQuestSpots.filter(t=>friends.includes(t.owner)).length,total:kingdomQuestSpots.length,unit:"friendships",hint:progress.animalRoyalFestival?"Royal Festival celebrated.":progress.animalRoyalChest?"Complete all five friendships and visit King Leon.":"Transform into a cat, explore the kingdom and collect its treasures.",extra:animalTreasures.filter(t=>(progress.animalTreasures??[]).includes(t.name)).length+" / "+animalTreasures.length+" treasures"},
            {id:"academy",title:"Astral Academy",unlocked:(progress.friendshipMemories??[]).includes("anime-training"),count:["fire","water","nature","light","ice","shadow"].filter(id=>(progress.friendshipMemories??[]).includes("guardian-victory:"+id)).length,total:6,unit:"elemental guardians",hint:"Complete anime training, then visit the Story Archive.",extra:"Defeat all six guardians to open the Astral Portal."},
            {id:"astral",title:"Astral Kingdom",unlocked:["fire","water","nature","light","ice","shadow"].every(id=>(progress.friendshipMemories??[]).includes("guardian-victory:"+id)),count:["fire","water","nature","light","ice","shadow"].filter(id=>(progress.friendshipMemories??[]).includes("guardian-victory:"+id)).length,total:6,unit:"portal requirements",hint:"Open the portal at the Star Observatory.",extra:"Explore the Star Fountain, Celestial Shrine and Moon Gate."},
            {id:"prehistoric",title:"Dinosaur Valley",unlocked:!!progress.archiveRead,count:dinosaurQuests.filter(q=>progress.dinosaurQuests?.[q.id]==="complete").length,total:dinosaurQuests.length,unit:"resident quests",hint:"Read the Story Archive and follow the ancient fossil map.",extra:progress.volcanoRescue==="rescued"?"Hatchling rescued.":"Discover the Ancient Volcano rescue."}
          ].map(q=><section key={q.id} className="mb-3 rounded-xl border border-[#d9ad83]/30 bg-[#40354c] p-3"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">{q.title}</h3><span className="text-xs">{q.unlocked?"Access available":"Access requirement pending"}</span></div><p className="text-sm">{q.hint}</p><p className="mt-1">{q.count} / {q.total} {q.unit}</p><div role="progressbar" aria-label={q.title+" "+q.unit} aria-valuemin={0} aria-valuemax={q.total} aria-valuenow={q.count} className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-[#a8d49b]" style={{width:(q.count/q.total*100)+"%"}}/></div><p className="my-2 text-xs">{q.extra}</p><button className={buttonClass} onClick={()=>{setShowJournal(false);setMapRegion(q.id);setShowMap(true);}}>Locate on map</button></section>)}
          <section className="mb-3 rounded-xl bg-[#40354c] p-3"><h3 className="font-bold">{festival.name}</h3><p>Visit {festival.place}. {progress.seasonalClaims?.includes(festivalKey)?"Gift claimed":"Seasonal gift available"}</p></section>
          <section className="rounded-xl bg-[#40354c] p-3"><h3 className="font-bold">Birthday Farm</h3><p>Produce: {progress.farmProduce??0} · {progress.farmPlantedAt?"Crop planted":"Plot available"}</p></section>
          </div>}
        {showInventory && (
          <div className="absolute inset-x-3 top-28 bottom-16 z-20 mx-auto max-w-3xl overflow-auto rounded-xl border border-[#d9ad83]/60 bg-[#21192e]/95 p-4 shadow-2xl sm:inset-x-10 sm:p-6">

            <div className="mb-4 flex items-center justify-between gap-4"><h2 className="font-serif text-2xl">Your Inventory</h2><button className={buttonClass} onClick={() => setShowInventory(false)}>Close inventory</button></div>

            <div className="mb-4 rounded-lg bg-[#40354c] p-3"><h3 className="font-bold">Wardrobe</h3>{(progress.wardrobe??[]).map(name=><button key={name} className={buttonClass} onClick={()=>setProgress(p=>({...p,accessory:name}))}>{name}{progress.accessory===name?" ✓":""}</button>)}<button className={buttonClass} onClick={()=>setProgress(p=>({...p,accessory:undefined}))}>Remove accessory</button></div>
            {inventory.length === 0 && (
              <p>Your inventory is empty.</p>
            )}

            <div className="grid gap-3 sm:grid-cols-2">

              {inventory.map((item) => {
                const potion = potions.find(
                  (p) => p.name === item
                );

                return (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-lg bg-[#40354c] p-3"
                  >

                    {potion && (
                      <img
                        src={`/assets/items/${potion.image}.png`}
                        alt={item}
                        className="h-16 w-16 object-contain"
                      />
                    )}

                    <div className="flex-1">

                      <p className="font-bold">
                        {item}
                      </p>

                      <p className="text-xs text-[#c5b6d8]">
                        {potion?.description}
                      </p>

                      {potion && (
                        <button
                          className={`${buttonClass} mt-2 text-sm`}
                          onClick={() => usePotion(item)}
                        >
                          {item === "Animal Potion" ||
                           item === "Reversal Potion"
                            ? "Drink Potion"
                            : "Inspect Item"}
                        </button>
                      )}

                    </div>

                  </div>
                );
              })}

            </div>

          </div>
        )}

        {world === "town" && Object.keys(decisions).length > 0 && (
          <section aria-label="Story journal" className="absolute left-3 top-36 z-10 max-w-[55%] sm:top-36 rounded-xl border border-[#d9ad83]/45 bg-[#21192e]/90 p-2 text-xs sm:left-5 sm:max-w-xs">
            <h2 className="font-bold">Story journal</h2>
            <ul className="mt-1 text-sm">
              {townStories.flatMap((story) => {
                const decision = decisions[story.host];
                if (!decision) return [];
                return [<li key={story.host}>{story.title} · {decision.prepared ? `Return to ${story.host}` : `Speak to ${storyTasks[decision.endingId][0]}`}</li>];
              })}
            </ul>
          </section>
        )}

        {showAlbum && (
          <div className="absolute inset-x-3 top-28 bottom-16 z-20 mx-auto max-w-3xl overflow-auto rounded-xl border border-[#d9ad83]/60 bg-[#21192e]/95 p-4 shadow-2xl sm:inset-x-10 sm:p-6">

            <div className="mb-4 flex items-center justify-between gap-4"><h2 className="font-serif text-2xl">Ending Collection</h2><button className={buttonClass} onClick={() => setShowAlbum(false)}>Close collection</button></div>

            {(progress.animalRoyalFestivalMemory||progress.animalRoyalFestival)&&<div className="mb-4 rounded-xl border border-[#e5bd83] bg-[#49354b] p-3"><h3 className="font-bold">Royal Festival Memory</h3><p>King Leon honored your friendship and courage in the Animal Kingdom.</p></div>}
            {(progress.explorerClaims??[]).length>0&&<section className="mb-4 rounded-xl border border-[#d9ad83]/40 p-3"><h3 className="font-bold">Explorer Titles</h3>{explorerMilestones.filter(m=>(progress.explorerClaims??[]).includes(m.count)).map(m=><p key={m.count}>✦ {m.title}</p>)}</section>}
            {(progress.birthdaySurpriseYears??[]).length>0&&<section className="mb-4 rounded-xl border border-[#d9ad83]/40 p-3"><h3 className="font-bold">Surprise Party Memories</h3>{(progress.birthdaySurpriseYears??[]).map(year=><p key={year}>✦ Surprise Birthday Party · {year}</p>)}</section>}
            {Object.keys(progress.birthdayKeepsakes??{}).length>0&&<section className="mb-4 rounded-xl border border-[#d9ad83]/40 p-3"><h3 className="font-bold">Birthday Keepsakes</h3>{Object.entries(progress.birthdayKeepsakes??{}).sort(([a],[b])=>b.localeCompare(a)).map(([year,items])=><div key={year} className="mt-2"><p className="font-semibold">{year}</p>{items.map(item=><div key={item} className="flex items-center gap-2">{birthdayGiftArt[item]&&<img src={birthdayGiftArt[item]} alt="" width={48} height={48} className="[image-rendering:pixelated]"/>}<span>{item}</span></div>)}</div>)}</section>}
            <div className="grid gap-3 sm:grid-cols-3">

              {allEndings.map((ending) => {
                const unlocked =
                  completedEndings.includes(ending.id);

                return (
                  <div
                    key={ending.id}
                    className="overflow-hidden rounded-lg border border-[#78627e] bg-[#40354c]"
                  >

                    {unlocked ? (
                      <>
                        {!("choice" in ending) && <img
                          src={`/assets/endings/${ending.id}.png`}
                          alt={ending.name}
                          className="aspect-video w-full object-cover"
                        />}

                        <div className="p-3">
                          <h3 className="font-bold">
                            {ending.name}
                          </h3>

                          <p className="mt-2 text-xs">
                            {ending.description}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex min-h-40 flex-col items-center justify-center p-4">

                        <span className="text-4xl">
                          🔒
                        </span>

                        <p className="mt-3">
                          Secret Ending
                        </p>

                      </div>
                    )}

                  </div>
                );
              })}

            </div>

          </div>
        )}

        {passportNotice&&<div role="status" className="pointer-events-none absolute inset-x-0 top-24 z-50 flex justify-center px-3"><div className="motion-safe:animate-pulse rounded-xl border border-[#e5c29a] bg-[#594337] px-4 py-3 text-center font-bold text-[#ffe2b0] shadow-lg">✦ {passportNotice} ✦</div></div>}
        {world === "animal" && kingdomNotice && <div role="status" className="pointer-events-none absolute inset-x-0 top-16 z-50 flex justify-center px-3"><div className="motion-safe:animate-pulse rounded-xl border border-[#e5c29a] bg-[#29283d] px-4 py-2 text-center text-sm font-bold text-[#ffe2b0] shadow-lg">✦ {kingdomNotice} ✦</div></div>}
        {world === "animal" && (
          <div className="absolute left-3 top-24 z-10 rounded-xl bg-[#21192e]/90 p-2 text-xs sm:left-5">

            Animal friendships: {friends.length}/5
            <details className="mt-2 max-w-56 rounded-lg border border-[#d9ad83]/40 p-2">
              <summary className="cursor-pointer font-bold">Secret Treasures ({animalTreasures.filter(t=>(progress.animalTreasures??[]).includes(t.name)).length}/3)</summary>
              {animalTreasures.map(t=><p key={t.name}>{(progress.animalTreasures??[]).includes(t.name)?t.name+" — Collected":t.clue}</p>)}
              <p>{progress.animalRoyalChest?"Royal Treasure Medal earned":"Find all three treasures, then visit the Royal Treasure Chest."}</p>{progress.animalRoyalChest&&<img alt="Royal Treasure Medal" src={"data:image/png;base64,"+animalTreasureSprites[5]} className="h-12 w-12 [image-rendering:pixelated]"/>}
            </details>
            <details className="mt-2 max-w-56 rounded-lg border border-[#d9ad83]/40 p-2">
              <summary className="cursor-pointer font-bold">Side Quest Board</summary>
              {animalSideQuests.map(q=>{const done=(progress.animalSideCompleted??[]).includes(q.id);const ready=animalSideReady(progress,q.id);return <div key={q.id} className="border-t border-[#d9ad83]/30 py-2"><p className="font-semibold">{q.title}</p><p>{q.description}</p><p>{q.reward} BC</p><button className={buttonClass} disabled={done||!ready} onClick={()=>{setProgress(p=>{if((p.animalSideCompleted??[]).includes(q.id)||!animalSideReady(p,q.id))return p;return {...p,coins:p.coins+q.reward,animalSideCompleted:[...(p.animalSideCompleted??[]),q.id]};});setKingdomNotice(q.title+" · +"+q.reward+" BC");}}>{done?"Completed":ready?"Claim reward":"In progress"}</button></div>;})}
            </details>
            <details className="mt-2 max-w-56 rounded-lg border border-[#d9ad83]/40 p-2">
              <summary className="cursor-pointer font-bold">Animal Wardrobe</summary>
              <p className="my-1">{animalBoutique.filter(item=>item.price===0||(progress.animalAccessories??[]).includes(item.id)).length+(progress.animalRoyalChest?1:0)}/{animalBoutique.length+1} available</p>
              <div className="grid max-h-48 grid-cols-2 gap-1 overflow-y-auto">
              {animalBoutique.map((item,index)=>{if(item.price!==0&&!(progress.animalAccessories??[]).includes(item.id))return null;const equipped=equippedAnimal(progress,animalNeckIds.includes(item.id))===item.id;return <button key={item.id} aria-pressed={equipped} className={buttonClass} onClick={()=>setProgress(p=>equipAnimal(p,item.id))}><img alt="" src={"data:image/png;base64,"+animalAccessorySprites[index]} className="mx-auto h-8 w-8 object-contain [image-rendering:pixelated]"/><span>{item.name}</span><span className="block">{equipped?"Equipped":"Equip"}</span></button>;})}
              </div>
              {progress.animalRoyalChest&&<button className={buttonClass} aria-pressed={equippedAnimal(progress,true)==="medal"} onClick={()=>setProgress(p=>equipAnimal(p,"medal"))}><img alt="" src={"data:image/png;base64,"+animalTreasureSprites[5]} className="mx-auto h-8 w-8 [image-rendering:pixelated]"/>Royal Treasure Medal · Exclusive · {equippedAnimal(progress,true)==="medal"?"Equipped":"Equip"}</button>}
              <button className={buttonClass} disabled={!equippedAnimal(progress,false)&&!equippedAnimal(progress,true)} onClick={()=>setProgress(p=>({...p,animalAccessory:undefined,animalHead:null,animalNeck:null}))}>Remove all accessories</button>
            </details>
            <details className="mt-2 max-w-56 rounded-lg border border-[#d9ad83]/40 p-2">
              <summary className="cursor-pointer font-bold">Animal Boutique</summary>
              <div className="max-h-48 overflow-y-auto">
              {animalBoutique.map((item,index)=>{const owned=item.price===0||(progress.animalAccessories??[]).includes(item.id);const equipped=equippedAnimal(progress,animalNeckIds.includes(item.id))===item.id;return <div key={item.id} className="border-t border-[#d9ad83]/30 py-2"><div className="flex items-center gap-2"><img alt="" src={"data:image/png;base64,"+animalAccessorySprites[index]} className="h-9 w-9 object-contain [image-rendering:pixelated]"/><p>{item.name} · {item.price===0?"Free":item.price+" BC"}</p></div><button className={buttonClass} disabled={!owned&&progress.coins<item.price} onClick={()=>{if(!owned&&pendingAnimalPurchase!==item.id){setPendingAnimalPurchase(item.id);return;}setPendingAnimalPurchase(null);setProgress(p=>{const has=item.price===0||(p.animalAccessories??[]).includes(item.id);if(has)return equipAnimal(p,item.id);if(p.coins<item.price)return p;return equipAnimal({...p,coins:p.coins-item.price,animalAccessories:[...(p.animalAccessories??[]),item.id]},item.id);});}}>{equipped?"Remove":owned?"Equip":pendingAnimalPurchase===item.id?"Confirm "+item.price+" BC":"Buy & equip"}</button>{!owned&&pendingAnimalPurchase===item.id&&<button className={buttonClass} onClick={()=>setPendingAnimalPurchase(null)}>Cancel</button>}</div>;})}
              </div>
              <p>Balance: {progress.coins} BC</p>{[false,true].map(neck=>{const selected=equippedAnimal(progress,neck);const index=animalBoutique.findIndex(item=>item.id===selected);if(selected==="medal")return <div key={String(neck)}><p>Neck: Royal Treasure Medal</p><img alt="Equipped medal" src={"data:image/png;base64,"+animalTreasureSprites[5]} className="h-12 w-12 [image-rendering:pixelated]"/></div>;return <div key={String(neck)}><p>{neck?"Neck":"Head"}: {animalBoutique[index]?.name??"None"}</p>{index>=0&&<img alt="Equipped accessory" src={"data:image/png;base64,"+animalAccessorySprites[index]} className="mx-auto h-12 w-12 object-contain [image-rendering:pixelated]"/>}</div>;})}
            </details>
            <details className="mt-2 max-w-56 rounded-lg border border-[#d9ad83]/40 p-2">
              <summary className="cursor-pointer font-bold">Kingdom Milestones</summary>
              {[{id:"welcome",title:"A Friendly Welcome",count:1,reward:20},{id:"circle",title:"Forest Friendship Circle",count:3,reward:40},{id:"community",title:"Kingdom Community",count:5,reward:60}].map(m=>{const count=kingdomQuestSpots.filter(s=>friends.includes(s.owner)).length;const claimed=(progress.kingdomBonusClaimed??[]).includes(m.id);return <div key={m.id} className="border-t border-[#d9ad83]/30 py-2"><p className="font-semibold">{m.title}</p><p>{Math.min(count,m.count)}/{m.count} friendships · {m.reward} BC</p><button className={buttonClass} disabled={claimed||count<m.count} onClick={()=>{if(claimed||count<m.count)return;setProgress(p=>{if((p.kingdomBonusClaimed??[]).includes(m.id)||kingdomQuestSpots.filter(s=>p.friends.includes(s.owner)).length<m.count)return p;return {...p,coins:p.coins+m.reward,kingdomBonusClaimed:[...(p.kingdomBonusClaimed??[]),m.id]};});tone(880,.2,.06,"triangle");setKingdomNotice(m.title+" · +"+m.reward+" BC");}}>{claimed?"Claimed":"Claim reward"}</button></div>;})}
            </details>
            <details className="mt-2 max-w-56 rounded-lg border border-[#d9ad83]/40 p-2">
              <summary className="cursor-pointer font-bold">Animal Quest Journal</summary>
              <p className="my-1">{kingdomQuestSpots.filter(spot => friends.includes(spot.owner)).length}/5 completed</p>
              {kingdomQuestSpots.map(spot => {
                const done = friends.includes(spot.owner);
                const collected = (progress.kingdomFavorCollected ?? []).includes(spot.owner);
                const started = (progress.kingdomFavorStarted ?? []).includes(spot.owner);
                return <div key={spot.owner} className="border-t border-[#d9ad83]/30 py-1">
                  <p className="font-semibold">{kingdomFavors[spot.owner].title}</p>
                  <p>{done ? "Completed" : collected ? "Return to " + spot.owner : started ? "Find " + spot.name : "Speak to " + spot.owner}</p>
                  <p className="text-[#d9ad83]">{done ? "50 BC earned" : "Reward: 50 BC"}</p>
                </div>;
              })}
            </details>

            <div className="mt-2 h-2 overflow-hidden rounded bg-[#211c30]">

              <div
                className="h-full bg-[#d9ad83]"
                style={{
                  width: `${Math.min(friends.length / 5, 1) * 100}%`,
                }}
              />

            </div>

          </div>
        )}

        <div className="absolute inset-0">

          <div
            ref={container}
            className="absolute inset-0 touch-none overflow-hidden"
          />

          {touchDevice && !place && !activeNPC && !activeEnding && !showMap && !showJournal && !showInventory && !showAlbum && <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 flex items-end justify-between px-5" style={{paddingBottom:"env(safe-area-inset-bottom)"}}><div role="group" aria-label="Movement joystick" className="pointer-events-auto relative h-24 w-24 touch-none select-none rounded-full border-2 border-[#e5c29a]/60 bg-[#29283d]/65" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);moveStick(e);}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))moveStick(e);}} onPointerUp={releaseStick} onPointerCancel={releaseStick} onLostPointerCapture={releaseStick}><div className="absolute left-1/2 top-1/2 h-10 w-10 rounded-full border border-[#ffe2b0] bg-[#a9858d]/90" style={{transform:`translate(calc(-50% + ${stick.x*25}px),calc(-50% + ${stick.y*25}px))`}}/></div><div className="pointer-events-auto flex items-end gap-3"><button aria-label="Hold to run" aria-pressed={runHeld} className={`h-14 w-14 touch-none rounded-full border-2 border-[#e5c29a] text-xs font-bold ${runHeld?"bg-[#e5c29a] text-[#29283d]":"bg-[#49354b]/90 text-[#ffe2b0]"}`} onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);touchRun.current=true;setRunHeld(true);}} onPointerUp={releaseRun} onPointerCancel={releaseRun} onLostPointerCapture={releaseRun}>Run</button><button className="pointer-events-auto h-16 w-16 touch-none rounded-full border-2 border-[#e5c29a] bg-[#49354b]/90 text-xs font-bold text-[#ffe2b0]" onPointerDown={e=>{e.preventDefault();touchAction.current=true;}}>Interact</button></div></div>}
          {world === "town" && room==="town" && <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl transition-colors duration-1000" style={{background:`rgba(${night?"24,25,70":dusk?"205,104,63":"247,180,120"},${night?.38:dusk?.20*Math.sin((dayMinute-1080)/120*Math.PI):dawn?.14*Math.sin((dayMinute-360)/120*Math.PI):0})`}} />}
          {world==="town" && <div className="pointer-events-none absolute right-3 top-3 rounded-lg bg-[#29283d]/85 px-3 py-1 text-xs text-[#ffe2b0]">{String(Math.floor(dayMinute/60)).padStart(2,"0")}:{String(dayMinute%60).padStart(2,"0")} · {night?"Night":dusk?"Sunset":dawn?"Sunrise":"Day"}</div>}

          {place && (
            <section className="absolute inset-0 z-30 flex items-end justify-center overflow-y-auto bg-black/40 px-3 pb-16 pt-24 sm:px-6">
              <div className="grid max-h-full w-full gap-2 overflow-y-auto rounded-xl border-2 border-[#d9ad83] bg-[#29283d] p-4">
                <h2 className="text-xl font-bold">{place.name}</h2>
                {world==="animal"&&place.name==="Royal Treasure Chest"&&<div className="grid gap-2"><p>Three ancient treasures unlock the royal chest.</p><p>{animalTreasures.filter(t=>(progress.animalTreasures??[]).includes(t.name)).length}/3 treasures</p><button className={optionClass} disabled={progress.animalRoyalChest||!animalTreasures.every(t=>(progress.animalTreasures??[]).includes(t.name))} onClick={()=>{setProgress(p=>p.animalRoyalChest||!animalTreasures.every(t=>(p.animalTreasures??[]).includes(t.name))?p:{...p,animalRoyalChest:true,coins:p.coins+100,inventory:p.inventory.includes("Royal Treasure Medal")?p.inventory:[...p.inventory,"Royal Treasure Medal"]});tone(880,.18,.08,"triangle");setKingdomNotice("Collection complete! Royal Treasure Medal · +100 BC");dismissPlace();}}>{progress.animalRoyalChest?"Chest opened":"Unlock royal chest (+100 BC)"}</button></div>}
                {world==="animal"&&animalTreasures.filter(t=>t.name===place.name).map(t=><div key={t.name}><p>A forgotten kingdom treasure glimmers here.</p><button className={optionClass} disabled={(progress.animalTreasures??[]).includes(t.name)} onClick={()=>{setProgress(p=>(p.animalTreasures??[]).includes(t.name)?p:{...p,animalTreasures:[...(p.animalTreasures??[]),t.name],coins:p.coins+t.reward});setKingdomNotice(t.name+" · +"+t.reward+" BC");dismissPlace();}}>Collect treasure (+{t.reward} BC)</button></div>)}
                {world === "animal" && kingdomQuestSpots.filter(spot => spot.name === place.name).map(spot => { const started = (progress.kingdomFavorStarted ?? []).includes(spot.owner); const collected = (progress.kingdomFavorCollected ?? []).includes(spot.owner); const done = friends.includes(spot.owner); return <div key={spot.name} className="grid gap-2"><p>{done ? "Quest completed." : collected ? "Return to " + spot.owner + "." : started ? "You found the quest item!" : "Speak to " + spot.owner + " first."}</p><button className={optionClass} disabled={!started || collected || done} onClick={() => {if(!started || collected || done)return;setProgress(p => !(p.kingdomFavorStarted ?? []).includes(spot.owner) || (p.kingdomFavorCollected ?? []).includes(spot.owner) || p.friends.includes(spot.owner) ? p : {...p, kingdomFavorCollected: [...(p.kingdomFavorCollected ?? []), spot.owner], mission: "Return to " + spot.owner});tone(880,.22,.07,"triangle");setKingdomNotice("Collected: "+spot.name+" · Return to "+spot.owner);dismissPlace();}}>Collect {spot.name}</button></div>; })}
                {place.name === "The Enchanted Cauldron" && <><p>Four witches keep their curious remedies and secrets inside.</p><button className={optionClass} onClick={() => enterRoom("magic")}>Enter the magic shop</button></>}
                {place.name === "Cauldron" && <div className="grid gap-3 rounded-xl border border-[#a998ce] bg-[#39304e] p-4">
                  <h3 className="font-bold">Cauldron Alchemy</h3>
                  <div className="relative mx-auto h-24 w-32" aria-hidden="true"><div className="absolute bottom-0 h-16 w-full rounded-b-[40px] rounded-t-xl border-4 border-[#716680] bg-[#252334]"/><div className="absolute top-6 h-5 w-full rounded-[50%] bg-[#83c8a1]"/><div className="absolute left-8 top-1 h-3 w-3 animate-bounce rounded-full bg-[#b8edb9]"/><div className="absolute right-8 top-3 h-2 w-2 animate-pulse rounded-full bg-[#b8edb9]"/></div>
                  <p>Choose two different ingredients. Discover all three recipes using the witches' clues.</p>
                  <div className="grid grid-cols-2 gap-2">{brewIngredients.map(item=><button key={item} aria-pressed={brewSelection.includes(item)} className={optionClass} onClick={()=>setBrewSelection(old=>old.includes(item)?old.filter(x=>x!==item):old.length<2?[...old,item]:[old[1],item])}>{brewSelection.includes(item)?"✓ ":""}{item}</button>)}</div>
                  <p>Selected: {brewSelection.join(" + ")||"None"}</p>
                  <button className={optionClass} disabled={brewSelection.length!==2} onClick={()=>{const recipe=brewRecipes.find(r=>r.ingredients.every(i=>brewSelection.includes(i)));if(!recipe){setBrewResult("A puff of purple smoke! No recipe discovered. Try another combination.");setBrewSelection([]);return;}const known=(progress.discoveredBrews??[]).includes(recipe.name);setBrewResult(known?recipe.name+" — already discovered.":recipe.name+" — "+recipe.effect+"!");setProgress(p=>(p.discoveredBrews??[]).includes(recipe.name)?p:{...p,discoveredBrews:[...(p.discoveredBrews??[]),recipe.name],energy:recipe.name==="Moonlight Tonic"?Math.min(100,(p.energy??100)+30):p.energy,coins:p.coins+(recipe.name==="Forest Fortune"?40:recipe.name==="Dream Elixir"?25:0)});setBrewSelection([]);}}>Brew potion</button>
                  <p aria-live="polite">{brewResult}</p>
                  <p>Recipe book: {(progress.discoveredBrews??[]).length}/3</p>
                  {brewRecipes.map(r=><p key={r.name} className="text-sm">{(progress.discoveredBrews??[]).includes(r.name)?r.name+": "+r.ingredients.join(" + "):"Hint: "+r.hint}</p>)}
                  <p className="text-xs">Discovery rewards are granted once per adventure. Transformation potions remain in the witches' shop.</p>
                </div>}
                {place.name === "Library" && <button className={optionClass} onClick={()=>enterRoom("library")}>Enter the library</button>}
                {place.name === "Flower Shop" && <button className={optionClass} onClick={()=>enterRoom("florist")}>Enter the flower shop</button>}
                {place.name === "Town Hall" && <button className={optionClass} onClick={()=>enterRoom("hall")}>Enter town hall</button>}
                {place.name === "Story Archive" && progress.archiveRead && <button className={optionClass} onClick={()=>enterRoom("prehistoric")}>Follow the ancient fossil map to Dinosaur Valley</button>}
                {place.name==="Fossil Grove" && <button className={optionClass} disabled={(progress.friendshipMemories??[]).includes("dino-fossil")} onClick={()=>setProgress(p=>(p.friendshipMemories??[]).includes("dino-fossil")?p:{...p,coins:p.coins+30,friendshipMemories:[...(p.friendshipMemories??[]),"dino-fossil"],mission:"Visit the Hatchling Nest"})}>Discover an ancient fossil (+30 BC)</button>}
                {room==="prehistoric" && place.name==="Fossil Grove" && (progress.friendshipMemories??[]).includes("dino-fossil") && <details className="rounded-xl border p-3"><summary className="font-bold">Prehistoric Boutique</summary><p>Balance: {progress.coins} BC · Collection: {progress.dinosaurShopOwned?.length??0}/12</p>{["Accessory","Costume","Toy","Decoration"].map(category=><div key={category} className="grid gap-1"><p className="font-bold">{category}</p>{prehistoricShop.filter(item=>item.category===category).map(item=>{const owned=(progress.dinosaurShopOwned??[]).includes(item.id);const wearable=category==="Accessory"||category==="Costume";return <div key={item.id} className="grid gap-1"><button className={optionClass} disabled={owned||progress.coins<item.price} onClick={()=>setProgress(p=>(p.dinosaurShopOwned??[]).includes(item.id)||p.coins<item.price||!(p.friendshipMemories??[]).includes("dino-fossil")?p:{...p,coins:p.coins-item.price,dinosaurShopOwned:[...(p.dinosaurShopOwned??[]),item.id]})}>{item.name} — {owned?"Owned":item.price===0?"Free":item.price+" BC"}</button>{owned&&wearable&&<button className={optionClass} onClick={()=>setProgress(p=>!(p.dinosaurShopOwned??[]).includes(item.id)?p:{...p,dinosaurAccessory:p.dinosaurAccessory===item.id?undefined:item.id})}>{progress.dinosaurAccessory===item.id?"Unequip":"Equip (saved selection)"}</button>}</div>})}</div>)}</details>}
                {room==="prehistoric" && place.name==="Hatchling Nest" && Object.values(progress.dinosaurEggs??{}).some(e=>e.hatched) && <div className="grid gap-2 rounded-xl border p-3"><p className="font-bold">Dinosaur Sanctuary</p><p>Residents: {Object.values(progress.dinosaurEggs??{}).filter(e=>e.hatched).length} · Improvements: {progress.dinosaurSanctuary?.length??0}/6</p>{sanctuaryUpgrades.map(u=><button key={u.id} className={optionClass} disabled={(progress.dinosaurSanctuary??[]).includes(u.id)||progress.coins<u.price} onClick={()=>setProgress(p=>!Object.values(p.dinosaurEggs??{}).some(e=>e.hatched)||(p.dinosaurSanctuary??[]).includes(u.id)||p.coins<u.price?p:{...p,coins:p.coins-u.price,dinosaurSanctuary:[...(p.dinosaurSanctuary??[]),u.id]})}>{u.name} — {(progress.dinosaurSanctuary??[]).includes(u.id)?"Built":u.price===0?"Free":u.price+" BC"}</button>)}</div>}
                {room==="prehistoric" && dinosaurQuests.map(q=>{const resident=dinosaurResidents.find(d=>d.id===q.id);const status=progress.dinosaurQuests?.[q.id];return <div key={q.id}>{resident?.place===place.name && <div className="grid gap-1 rounded-xl border p-2"><p className="font-bold">{q.name} — {resident.name}</p>{!status?<button className={optionClass} disabled={(progress.valleyFriendship?.[q.id]??0)<40} onClick={()=>setProgress(p=>p.dinosaurQuests?.[q.id]||(p.valleyFriendship?.[q.id]??0)<40?p:{...p,dinosaurQuests:{...p.dinosaurQuests,[q.id]:"started"},mission:"Find "+q.item+" at "+q.target})}>Accept quest (40 friendship required)</button>:status==="started"?<p>Find {q.item} at {q.target}.</p>:status==="found"?<button className={optionClass} onClick={()=>setProgress(p=>p.dinosaurQuests?.[q.id]!=="found"?p:{...p,coins:p.coins+q.reward,dinosaurQuests:{...p.dinosaurQuests,[q.id]:"complete"},valleyFriendship:{...p.valleyFriendship,[q.id]:Math.min(100,(p.valleyFriendship?.[q.id]??0)+20)},mission:"Explore Dinosaur Valley"})}>Complete quest (+{q.reward} BC, +20 friendship)</button>:<p>Completed · Collectible: {q.item}</p>}</div>}{q.target===place.name&&status==="started"&&<button className={optionClass} onClick={()=>setProgress(p=>p.dinosaurQuests?.[q.id]!=="started"?p:{...p,dinosaurQuests:{...p.dinosaurQuests,[q.id]:"found"},mission:"Return to "+(resident?.name??"your friend")})}>Collect {q.item}</button>}</div>})}
                {room==="prehistoric" && dinosaurResidents.filter(d=>d.place===place.name).map(d=><div key={d.id} className="grid gap-2 rounded-xl border p-3"><p className="font-bold">{d.name} — {d.species}</p><p>{d.personality} · Friendship {progress.valleyFriendship?.[d.id]??0}/100</p><p>{d.dialogue}</p><button className={optionClass} disabled={(progress.valleyFriendship?.[d.id]??0)>=100||(progress.friendshipMemories??[]).includes("dino-chat:"+d.id+":"+new Date().toLocaleDateString("en-CA"))} onClick={()=>{const key="dino-chat:"+d.id+":"+new Date().toLocaleDateString("en-CA");setProgress(p=>(p.friendshipMemories??[]).includes(key)||(p.valleyFriendship?.[d.id]??0)>=100?p:{...p,valleyFriendship:{...p.valleyFriendship,[d.id]:Math.min(100,(p.valleyFriendship?.[d.id]??0)+20)},friendshipMemories:[...(p.friendshipMemories??[]),key]});}}>Chat with {d.name} (+20 friendship daily)</button></div>)}
                {room==="prehistoric" && place.name==="Hatchling Nest" && (progress.friendshipMemories??[]).includes("dino-fossil") && <div className="grid gap-2 rounded-xl border p-3"><p className="font-bold">Dinosaur Nursery</p><p>Adopt one free egg of each species. Eggs hatch after 10 minutes, even while you are away.</p>{valleySpecies.map(d=>{const egg=progress.dinosaurEggs?.[d.id];return <div key={d.id} className="grid gap-1"><p>{d.name} — {egg?.hatched?egg.name:egg?"Incubating":"Available"}</p>{!egg?<button className={optionClass} onClick={()=>setProgress(p=>p.dinosaurEggs?.[d.id]||!(p.friendshipMemories??[]).includes("dino-fossil")?p:{...p,dinosaurEggs:{...p.dinosaurEggs,[d.id]:{startedAt:Date.now()}}})}>Adopt egg (free)</button>:!egg.hatched?<button className={optionClass} onClick={()=>{if(Date.now()-egg.startedAt<600000){setNotice("Your egg is still incubating.");return;}const name=window.prompt("Name your hatchling",d.name)?.trim().slice(0,24);if(!name)return;setProgress(p=>{const current=p.dinosaurEggs?.[d.id];return !current||current.hatched||Date.now()-current.startedAt<600000?p:{...p,dinosaurEggs:{...p.dinosaurEggs,[d.id]:{...current,hatched:true,name}}};});}}>Check egg and hatch</button>:<div className="grid gap-1"><p>{(egg.bond??0)>=100?"Adult":(egg.bond??0)>=50?"Juvenile":"Baby"} · Trust {egg.bond??0}/100</p><progress className="w-full" max={100} value={egg.bond??0}/>{["Feed","Pet","Bathe","Play"].map(action=><button key={action} className={optionClass} disabled={egg.careDay===new Date().toLocaleDateString("en-CA")&&(egg.careActions??[]).includes(action)} onClick={()=>{const day=new Date().toLocaleDateString("en-CA");setProgress(p=>{const current=p.dinosaurEggs?.[d.id];if(!current?.hatched)return p;const actions=current.careDay===day?current.careActions??[]:[];if(actions.includes(action))return p;return {...p,dinosaurEggs:{...p.dinosaurEggs,[d.id]:{...current,bond:Math.min(100,(current.bond??0)+5),careDay:day,careActions:[...actions,action]}}};});}}>{action} {egg.name} (+5 trust)</button>)}{(egg.bond??0)>=100 && <button className={optionClass} onClick={()=>setProgress(p=>!p.dinosaurEggs?.[d.id]?.hatched||(p.dinosaurEggs[d.id].bond??0)<100?p:{...p,dinosaurMount:p.dinosaurMount===d.id?undefined:d.id})}>{progress.dinosaurMount===d.id?"Dismount":"Ride "+egg.name+" (valley speed bonus)"}</button>}<p>Your dinosaur stays safe while you are away.</p></div>}</div>})}</div>}
                {place.name==="Hatchling Nest" && <><p>A tiny egg rests among the ferns. Its shell is warm.</p><button className={optionClass} disabled={!(progress.friendshipMemories??[]).includes("dino-fossil")||(progress.friendshipMemories??[]).includes("dino-elixir")} onClick={()=>setProgress(p=>!(p.friendshipMemories??[]).includes("dino-fossil")||(p.friendshipMemories??[]).includes("dino-elixir")?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),"dino-elixir"],mission:"Visit Ancient Volcano to awaken your dinosaur form"})}>Discover Dinosaur Elixir</button></>}
                {place.name==="Ancient Volcano" && (progress.friendshipMemories??[]).includes("dino-elixir") && <div className="grid gap-2"><p className="font-bold">Choose your dinosaur species</p>{valleySpecies.map(d=><button key={d.id} className={optionClass} disabled={form!=="human"} onClick={()=>setProgress(p=>p.form!=="human"||!(p.friendshipMemories??[]).includes("dino-elixir")?p:{...p,valleySpecies:d.id})}>{d.name} — {d.trait}{(progress.dinosaurSpecies??"trex")===d.id?" — Selected":""}</button>)}</div>}
                {place.name==="Ancient Volcano" && (progress.friendshipMemories??[]).includes("dino-elixir") && <><p>{progress.dinosaurForm?"Dinosaur form active":"Human form active"}</p><button className={optionClass} disabled={form!=="human"} onClick={()=>setProgress(p=>p.form!=="human"?p:{...p,dinosaurForm:!p.dinosaurForm})}>{progress.dinosaurForm?"Return to human appearance":"Drink Dinosaur Elixir and awaken dinosaur form"}</button></>}
                {room==="prehistoric" && place.name==="Ancient Volcano" && progress.volcanoRescue==="rescued" && <div className="grid gap-2 rounded-xl border p-3"><p className="font-bold">Dinosaur Valley Finales</p>{dinosaurFinales.map((e,index)=>{const adults=valleySpecies.every(d=>progress.dinosaurEggs?.[d.id]?.hatched&&(progress.dinosaurEggs[d.id].bond??0)>=100);const sanctuary=sanctuaryUpgrades.every(u=>(progress.dinosaurSanctuary??[]).includes(u.id));const friends=dinosaurResidents.every(d=>(progress.valleyFriendship?.[d.id]??0)>=100);const quests=dinosaurQuests.every(q=>progress.dinosaurQuests?.[q.id]==="complete");const eligible=[true,adults,sanctuary,friends,adults&&sanctuary&&friends&&quests][index];return <button key={e.id} className={optionClass} disabled={!eligible} onClick={()=>{if(!eligible)return;setProgress(p=>p.completedEndings.includes(e.id)?p:{...p,coins:p.coins+75,completedEndings:[...p.completedEndings,e.id]});dismissPlace();setActiveEnding(e);dialogueOpen.current=true;}}>{eligible?e.name:index===4?"Secret ending — complete every valley milestone":e.name+" — "+["","Raise all six dinosaurs","Build all six upgrades","Maximize all six friendships"][index]}{progress.completedEndings.includes(e.id)?" — Collected":""}</button>})}</div>}
                {room==="prehistoric" && place.name==="Ancient Volcano" && <div className="grid gap-2 rounded-xl border p-3"><p className="font-bold">The Lost Hatchling</p>{!progress.volcanoRescue?<><p>Pebble heard a hatchling calling from a hidden cave. Complete two dinosaur friendship quests to prepare for the rescue.</p><button className={optionClass} disabled={Object.values(progress.dinosaurQuests??{}).filter(q=>q==="complete").length<2} onClick={()=>setProgress(p=>p.volcanoRescue||Object.values(p.dinosaurQuests??{}).filter(q=>q==="complete").length<2?p:{...p,volcanoRescue:"started",mission:"Collect rescue supplies at Fossil Grove"})}>Begin rescue adventure</button></>:progress.volcanoRescue==="started"?<p>Gather rescue supplies at Fossil Grove.</p>:progress.volcanoRescue==="supplies"?<><p>A frightened hatchling is hiding behind a fallen branch. Approach quietly and offer the supplies.</p><button className={optionClass} onClick={()=>setProgress(p=>p.volcanoRescue!=="supplies"?p:{...p,volcanoRescue:"rescued",coins:p.coins+150,friendshipMemories:[...(p.friendshipMemories??[]),"volcano-rescue"],mission:"Visit the rescued hatchling at Hatchling Nest"})}>Guide the hatchling to safety (+150 BC)</button></>:<p>The hatchling is safe! You earned the Volcano Guardian memory.</p>}</div>}
                {room==="prehistoric" && place.name==="Fossil Grove" && progress.volcanoRescue==="started" && <button className={optionClass} onClick={()=>setProgress(p=>p.volcanoRescue!=="started"?p:{...p,volcanoRescue:"supplies",mission:"Return to Ancient Volcano"})}>Gather rescue supplies</button>}
                {room==="prehistoric" && place.name==="Hatchling Nest" && progress.volcanoRescue==="rescued" && <p>The rescued hatchling is resting safely beside Trixie.</p>}
                {place.name==="Ancient Volcano" && <p>A gentle plume of steam rises above the valley.</p>}
                {place.name === "Story Archive" && (progress.friendshipMemories??[]).includes("anime-training") && <button className={optionClass} onClick={()=>enterRoom("academy")}>Enter Astral Academy</button>}
                {place.name==="Astral Library" && <button className={optionClass} disabled={(progress.friendshipMemories??[]).includes("astral-library")} onClick={()=>setProgress(p=>(p.friendshipMemories??[]).includes("astral-library")?p:{...p,coins:p.coins+30,friendshipMemories:[...(p.friendshipMemories??[]),"astral-library"]})}>Study the Star Codex (+30 BC)</button>}
                {place.name==="Meditation Circle" && <button className={optionClass} onClick={()=>setProgress(p=>({...p,magicMana:magicRank(p.friendshipMemories).mana}))}>Restore mana</button>}
                {place.name==="Return to Academy" && <button className={optionClass} onClick={()=>enterRoom("academy")}>Return to Astral Academy</button>}
                {place.name==="Star Observatory" && ["fire","water","nature","light","ice","shadow"].every(id=>(progress.friendshipMemories??[]).includes("guardian-victory:"+id)) && <button className={optionClass} onClick={()=>enterRoom("astral")}>Open the Astral Portal</button>}
                {place.name==="Star Fountain" && <button className={optionClass} onClick={()=>setProgress(p=>({...p,magicMana:magicRank(p.friendshipMemories).mana}))}>Drink starlight — restore mana</button>}
                {place.name==="Celestial Shrine" && <div className="grid gap-2"><p className="font-bold">Magical Transformations</p>{[{id:"astral-knight",name:"Astral Knight",key:"astral-blessing",bonus:5},{id:"eclipse-sovereign",name:"Eclipse Sovereign",key:"eclipse-victory",bonus:10}].map(t=><button key={t.id} className={optionClass} disabled={!(progress.friendshipMemories??[]).includes(t.key)} onClick={()=>setProgress(p=>!(p.friendshipMemories??[]).includes(t.key)?p:{...p,magicTransformation:t.id})}>{t.name} (+{t.bonus} attack) — {progress.magicTransformation===t.id?"Active":(progress.friendshipMemories??[]).includes(t.key)?"Transform":"Locked"}</button>)}<button className={optionClass} disabled={!progress.magicTransformation} onClick={()=>setProgress(p=>({...p,magicTransformation:undefined}))}>Return to normal form</button></div>}
                {place.name==="Celestial Shrine" && <button className={optionClass} disabled={(progress.friendshipMemories??[]).includes("astral-blessing")} onClick={()=>setProgress(p=>(p.friendshipMemories??[]).includes("astral-blessing")?p:{...p,coins:p.coins+100,friendshipMemories:[...(p.friendshipMemories??[]),"astral-blessing"],mission:"Investigate the Moon Gate"})}>Receive the Astral Blessing (+100 BC)</button>}
                {place.name==="Moon Gate" && (progress.friendshipMemories??[]).includes("eclipse-victory") && <div className="grid gap-2"><p className="font-bold">Choose the fate of the Astral Kingdom</p>{animeFinales.map(e=>{const m=progress.friendshipMemories??[];const eligible=e.id!=="eternal-eclipse"||(m.includes("astral-library")&&["fire","water","nature","light","ice","shadow"].every(id=>m.includes("anime-element:"+id)&&m.includes("guardian-victory:"+id))&&progress.magicTransformation==="eclipse-sovereign");return <button key={e.id} className={optionClass} disabled={!eligible} onClick={()=>{if(!eligible)return;setProgress(p=>p.completedEndings.includes(e.id)?p:{...p,coins:p.coins+75,completedEndings:[...p.completedEndings,e.id]});dismissPlace();setActiveEnding(e);dialogueOpen.current=true;}}>{eligible?e.name:"Secret ending — study the Codex, master every element and assume the Eclipse form"}{progress.completedEndings.includes(e.id)?" — Collected":""}</button>})}</div>}
                {place.name==="Moon Gate" && (progress.friendshipMemories??[]).includes("astral-blessing") && (()=>{const b=progress.eclipseBattle;const won=(progress.friendshipMemories??[]).includes("eclipse-victory");const phase=!b||b.enemy>120?1:b.enemy>60?2:3;const weak=["light","shadow","fire"][phase-1];return <div className="grid gap-2"><p className="font-bold">The Eclipse King</p>{!b||b.hp<=0||b.enemy<=0?<button className={optionClass} onClick={()=>setProgress(p=>({...p,eclipseBattle:{hp:100,enemy:180},magicMana:magicRank(p.friendshipMemories).mana}))}>Challenge the Eclipse King</button>:<><p>Phase {phase}/3 · King: {b.enemy}/180 HP · Your HP: {b.hp}/100</p><p>Mana: {progress.magicMana??100} · Weakness: {weak}</p>{["fire","water","nature","light","ice","shadow"].map(id=><button key={id} className={optionClass} disabled={!(progress.friendshipMemories??[]).includes("anime-element:"+id)} onClick={()=>setProgress(p=>({...p,magicElement:id}))}>{id}{progress.magicElement===id?" — Equipped":""}</button>)}<button className={optionClass} disabled={!progress.magicElement||(progress.magicMana??100)<10} onClick={()=>setProgress(p=>{const q=p.eclipseBattle;if(!q||q.hp<=0||q.enemy<=0||!p.magicElement||!(p.friendshipMemories??[]).includes("anime-element:"+p.magicElement)||(p.magicMana??100)<10)return p;const stage=q.enemy>120?1:q.enemy>60?2:3;const enemy=Math.max(0,q.enemy-(p.magicElement===["light","shadow","fire"][stage-1]?35:15)-magicRank(p.friendshipMemories).bonus-(p.magicTransformation==="eclipse-sovereign"&&(p.friendshipMemories??[]).includes("eclipse-victory")?10:p.magicTransformation==="astral-knight"&&(p.friendshipMemories??[]).includes("astral-blessing")?5:0));const reward=enemy===0&&!(p.friendshipMemories??[]).includes("eclipse-victory");return {...p,magicMana:(p.magicMana??100)-10,eclipseBattle:{enemy,hp:enemy===0?q.hp:Math.max(0,q.hp-(12+stage*3))},coins:p.coins+(reward?300:0),friendshipMemories:reward?[...(p.friendshipMemories??[]),"eclipse-victory"]:p.friendshipMemories};})}>Cast spell (10 MP)</button><button className={optionClass} onClick={()=>setProgress(p=>!p.eclipseBattle||p.eclipseBattle.hp<=0||p.eclipseBattle.enemy<=0?p:{...p,eclipseBattle:{...p.eclipseBattle,hp:Math.max(0,p.eclipseBattle.hp-5)},magicMana:Math.min(magicRank(p.friendshipMemories).mana,(p.magicMana??100)+10)})}>Guard (+10 MP)</button></>}{won&&<p>The Eclipse King has fallen. First victory reward: 300 BC.</p>}{b?.hp===0&&<p>Defeated. You may challenge the king again.</p>}</div>;})()}
                {place.name==="Moon Gate" && <p>{(progress.friendshipMemories??[]).includes("astral-blessing")?"A mysterious presence waits beyond the gate.":"Seek the blessing of the Celestial Shrine first."}</p>}
                {place.name==="Star Observatory" && <><p>Six elemental stars illuminate the path to a forgotten realm.</p><p>Guardians defeated: {(progress.friendshipMemories??[]).filter(k=>k.startsWith("guardian-victory:")).length}/6</p></>}
                {place.name === "Story Archive" && <><button className={optionClass} disabled={progress.archiveRead} onClick={()=>setProgress(p=>p.archiveRead?p:{...p,archiveRead:true,coins:p.coins+25})}>{progress.archiveRead?"Archive discovered":"Read the forgotten stories (+25 BC)"}</button><p>The village archive holds stories about mysterious potions and forgotten birthday wishes.</p><p>Ask the witches about potions, or follow Theo’s lantern toward the forest to discover hidden stories.</p></>}
                {place.name==="Theatre Stage" && <><p>Welcome to the Town Hall theatre. Rehearse with Hazel before your debut.</p><button className={optionClass} disabled={["comedy","mystery","musical"].some(id=>!(progress.friendshipMemories??[]).includes("theatre-rehearsal:"+id))||(progress.friendshipMemories??[]).includes("theatre-debut")} onClick={()=>{setProgress(p=>["comedy","mystery","musical"].some(id=>!(p.friendshipMemories??[]).includes("theatre-rehearsal:"+id))||(p.friendshipMemories??[]).includes("theatre-debut")?p:{...p,coins:p.coins+100,friendshipMemories:[...(p.friendshipMemories??[]),"theatre-debut"]});}}>Perform your debut (+100 BC)</button></>}
                {place.name==="Theatre Stage" && (progress.friendshipMemories??[]).includes("theatre-debut") && <div className="grid gap-2"><p className="font-bold">Special performances</p>{[{id:"comedy",title:"Birthday Comedy Night",reaction:"The audience laughs and gives you a standing ovation."},{id:"mystery",title:"The Midnight Mystery",reaction:"The audience gasps at the final revelation."},{id:"musical",title:"A Birthday Musical",reaction:"The audience sings along and applauds."}].map(show=>{const key="theatre-show:"+show.id;const done=(progress.friendshipMemories??[]).includes(key);return <div key={show.id}><button className={optionClass} disabled={done} onClick={()=>{setProgress(p=>!(p.friendshipMemories??[]).includes("theatre-debut")||(p.friendshipMemories??[]).includes(key)?p:{...p,coins:p.coins+50,friendshipMemories:[...(p.friendshipMemories??[]),key]});setMessage(show.reaction);}}>{show.title} — {done?"Completed":"+50 BC"}</button>{done&&<p>{show.reaction}</p>}</div>;})}<p>Shows completed: {(progress.friendshipMemories??[]).filter(k=>k.startsWith("theatre-show:")).length}/3</p></div>}
                {place.name==="Theatre Stage" && ["comedy","mystery","musical"].every(id=>(progress.friendshipMemories??[]).includes("theatre-rehearsal:"+id)&&(progress.friendshipMemories??[]).includes("theatre-show:"+id)) && (progress.friendshipMemories??[]).includes("theatre-debut") && <button className={optionClass} onClick={()=>{setProgress(p=>p.completedEndings.includes(theatreEnding.id)?p:{...p,coins:p.coins+100,completedEndings:[...p.completedEndings,theatreEnding.id]});dismissPlace();setActiveEnding(theatreEnding);dialogueOpen.current=true;}}>Take your final bow — The Birthday Superstar</button>}
                {place.name==="Costume Chest" && <div className="grid gap-2"><p>Collect theatrical costume vouchers after your debut. Each voucher is a permanent collectible.</p>{[{id:"comedy",name:"Comedy Costume Voucher"},{id:"mystery",name:"Mystery Costume Voucher"},{id:"musical",name:"Musical Costume Voucher"}].map(item=>{const key="theatre-costume:"+item.id;const owned=(progress.friendshipMemories??[]).includes(key);return <button key={item.id} className={optionClass} disabled={owned||!(progress.friendshipMemories??[]).includes("theatre-debut")} onClick={()=>setProgress(p=>!(p.friendshipMemories??[]).includes("theatre-debut")||(p.friendshipMemories??[]).includes(key)?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),key]})}>{item.name} — {owned?"Collected":"Claim free"}</button>;})}<p>Costume vouchers collected: {(progress.friendshipMemories??[]).filter(k=>k.startsWith("theatre-costume:")).length}/3</p></div>}
                {place.name === "Celebration Board" && <><p>Welcome to Birthday World! Visit the fair, meet the residents and help prepare the celebration.</p><p>Completed endings: {progress.completedEndings.length}</p></>}
                {place.name === "Birthday Market" && <button className={optionClass} onClick={() => enterRoom("market")}>Enter the birthday market</button>}
                {Object.entries(progress.partnerDateLocations??{}).filter(([friend,destination])=>!(progress.friendshipMemories??[]).includes("destination-date:"+friend)&&((destination==="Secret Beach"&&room==="beach")||(destination==="Lantern Woods"&&room==="forest")||(destination==="Birthday Cafe"&&place.name==="Cafe Corner"))).map(([friend,destination])=><div key={friend} className="grid gap-2 rounded-xl border border-[#d9a4b9] bg-[#493044] p-3"><p className="font-bold">A date at {destination}</p><p>Share a birthday moment with {friend.split(":")[1]??"your partner"}.</p>{["Share a birthday wish","Talk about your dreams"].map(choice=><button key={choice} className={optionClass} onClick={()=>{const key="destination-date:"+friend;setProgress(p=>(p.friendshipMemories??[]).includes(key)||p.partnerDateLocations?.[friend]!==destination?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),key],relationships:{...p.relationships,[friend]:Math.min(100,(p.relationships?.[friend]??0)+15)}});setMessage(choice==="Share a birthday wish"?"May we celebrate many more birthdays together.":"I hope we can make those dreams come true together.");dismissPlace();}}>{choice}</button>)}</div>)}
                {room==="hall" && Object.entries(progress.weddingPlans??{}).filter(([friend])=>progress.adultMarriageConfirmed?.[friend]&&(progress.friendshipMemories??[]).includes("engagement:"+friend)&&!(progress.friendshipMemories??[]).includes("wedding:"+friend)).map(([friend,plan])=><div key={friend} className="grid gap-2 rounded-xl border border-[#d9a4b9] bg-[#493044] p-3"><p className="font-bold">A Birthday Wedding</p><p>{plan.theme} ceremony · {plan.guests}</p><p>Do you wish to celebrate your marriage together?</p><button className={optionClass} onClick={()=>{setProgress(p=>!p.adultMarriageConfirmed?.[friend]||!(p.friendshipMemories??[]).includes("engagement:"+friend)||(p.friendshipMemories??[]).includes("wedding:"+friend)?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),"wedding:"+friend]});setMessage("Together, we begin a new chapter. Happy wedding day!");dismissPlace();}}>Exchange vows</button><button className={optionClass} onClick={dismissPlace}>Celebrate another time</button></div>)}
                {place.name === "Cafe Corner" && <><p>Welcome to the market café. Help prepare a birthday table and earn 80 BC once per adventure.</p><button className={optionClass} disabled={progress.cafeShiftDone || energy<20} onClick={() => setProgress(p => p.cafeShiftDone || (p.energy??100)<20 ? p : {...p,coins:p.coins+80,energy:(p.energy??100)-20,cafeShiftDone:true})}>{progress.cafeShiftDone ? "Table ready — reward collected" : "Help arrange the birthday table (+80 BC, −20 energy)"}</button><button className={optionClass} disabled={energy>=100 || coins<10} onClick={()=>setProgress(p=>p.coins<10||(p.energy??100)>=100?p:{...p,coins:p.coins-10,energy:Math.min(100,(p.energy??100)+30)})}>Enjoy a hot chocolate (+30 energy, 10 BC)</button></>}
                {place.name === "Clothing Counter" && <><div className="rounded-2xl border border-[#c9a8d8]/40 bg-[#40354c] p-3"><p className="text-xs uppercase tracking-widest text-[#e8c8ee]">Birthday Market</p><h3 className="text-xl font-bold">The Birthday Boutique</h3><p className="text-sm">Your balance: {coins} BC</p></div><div className="flex flex-wrap gap-1" role="group" aria-label="Shop category">{["All","Outfits","Accessories","Owned"].map(category=><button key={category} type="button" aria-pressed={shopCategory===category} className={`rounded-full px-3 py-1 text-xs font-semibold ${shopCategory===category?"bg-[#e8c8ee] text-[#302638]":"bg-[#40354c] text-white"}`} onClick={()=>setShopCategory(category)}>{category}</button>)}</div><label className="block text-xs">Search items<input value={shopSearch} onChange={e=>setShopSearch(e.target.value)} placeholder="Search by name" className="mt-1 w-full rounded-lg bg-[#40354c] p-2 text-sm text-white"/></label>{shopPreview&&(()=>{const outfit=shopPreview.kind==="outfit"?shopOutfits.find(o=>o.name===shopPreview.name):undefined;const accessory=shopPreview.kind==="accessory"?accessories.find(a=>a.name===shopPreview.name):undefined;const item=outfit??accessory;if(!item)return null;const owned=(outfit?progress.purchasedOutfits:progress.wardrobe)?.includes(item.name)??false;const allowed=!outfit||!!party?.customColors;const worn=outfit??equippedOutfit;return <section className="rounded-xl border border-[#c9a8d8]/40 bg-[#40354c] p-3"><h4 className="font-bold">Fitting Room</h4><div className="relative mx-auto w-28"><img alt="Character outfit preview" className="w-full [image-rendering:pixelated]" src={party?.customColors?customAvatarUrl(worn?{...party.customColors,clothes:worn.color}:party.customColors,party.hairStyle,worn?.style??party.outfit,party.accessory):`/assets/characters/${party?.avatar??"preset-1"}.png`}/>{accessory&&<span className="absolute left-1/2 top-0 -translate-x-1/2 text-3xl" style={{color:"#"+accessory.color.toString(16).padStart(6,"0")}}>{accessory.name.includes("Crown")?"♛":accessory.name.includes("Hat")?"♠":accessory.name.includes("Glasses")?"∞":accessory.name.includes("Bow")?"⋈":"✦"}</span>}</div><p className="font-semibold">{item.name}</p><p className="text-xs">{owned?"Already owned":item.price+" BC"}{!allowed?" — Custom characters only":""}</p>{accessory&&<p className="text-xs">Approximate accessory preview</p>}<button className={optionClass} disabled={!allowed||(!owned&&coins<item.price)} onClick={()=>{setProgress(p=>{const list=outfit?p.purchasedOutfits??[]:p.wardrobe??[];const has=list.includes(item.name);if(!has&&p.coins<item.price)return p;return outfit?{...p,coins:p.coins-(has?0:item.price),purchasedOutfits:has?list:[...list,item.name],equippedOutfit:item.name}:{...p,coins:p.coins-(has?0:item.price),wardrobe:has?list:[...list,item.name],accessory:item.name};});setShopPreview(null);}}>{owned?"Equip item":"Buy and equip — "+item.price+" BC"}</button><button className={optionClass} onClick={()=>setShopPreview(null)}>Cancel preview</button></section>;})()}{shopCategory!=="Accessories"&&<><p className="font-bold">Outfit Collection</p><p className="text-sm">Owned: {shopOutfits.filter(o=>(progress.purchasedOutfits??[]).includes(o.name)).length}/{shopOutfits.length}</p>{!party?.customColors && <p>Custom characters can wear these outfits. Preset characters keep their original artwork.</p>}<div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">{shopOutfits.filter(o=>o.name.toLowerCase().includes(shopSearch.trim().toLowerCase())&&(shopCategory!=="Owned"||(progress.purchasedOutfits??[]).includes(o.name))).map(o=><button key={o.name} className="flex min-w-0 flex-col items-center gap-1 rounded-xl border border-[#c9a8d8]/40 bg-[#40354c] p-2 text-center text-sm hover:bg-[#594663] disabled:opacity-50" aria-pressed={shopPreview?.name===o.name} onClick={()=>setShopPreview({kind:"outfit",name:o.name})}><span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#2d2637]"><svg viewBox="0 0 48 48" className="h-10 w-10"><path d={o.style===17||o.style===22?"M17 5h14l-2 15 12 22H7l12-22z":"M15 6l9 4 9-4 11 10-8 9-5-5v22H17V20l-5 5-8-9z"} fill={o.color} stroke="#f5e7f5" strokeWidth="1.5"/></svg></span><span className="font-semibold">{o.name}</span><span>{progress.equippedOutfit===o.name?"Equipped":(progress.purchasedOutfits??[]).includes(o.name)?"Equip":o.price+" BC"}</span></button>)}</div><button className={optionClass} onClick={()=>setProgress(p=>({...p,equippedOutfit:undefined}))}>Wear original outfit</button></>}{shopCategory!=="Outfits"&&<><p>Accessory Collection — buy once and equip anytime at this counter.</p><p className="text-sm">Owned: {accessories.filter(a=>(progress.wardrobe??[]).includes(a.name)).length}/{accessories.length}</p><div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">{accessories.filter(a=>a.name.toLowerCase().includes(shopSearch.trim().toLowerCase())&&(shopCategory!=="Owned"||(progress.wardrobe??[]).includes(a.name))).map(a=><button key={a.name} className="flex min-w-0 flex-col items-center gap-1 rounded-xl border border-[#c9a8d8]/40 bg-[#40354c] p-2 text-center text-sm hover:bg-[#594663] disabled:opacity-50" aria-pressed={shopPreview?.name===a.name} onClick={()=>setShopPreview({kind:"accessory",name:a.name})}><span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-lg text-2xl" style={{backgroundColor:"#"+a.color.toString(16).padStart(6,"0")}}>{a.name.includes("Crown")?"♛":a.name.includes("Hat")?"♠":a.name.includes("Glasses")?"∞":a.name.includes("Bow")?"⋈":"✦"}</span><span className="font-semibold">{a.name}</span><span>{progress.accessory===a.name?"Equipped":(progress.wardrobe??[]).includes(a.name)?"Equip":a.price+" BC"}</span></button>)}</div><button className={optionClass} onClick={()=>setProgress(p=>({...p,accessory:undefined}))}>Remove accessory</button></>}</>}
                {place.name === "Gift Counter" && <><p>Choose a wrapped birthday gift. Price: 50 BC.</p><button className={optionClass} disabled={coins < 50 || inventory.includes("Wrapped Gift")} onClick={() => setProgress(p => p.coins < 50 || p.inventory.includes("Wrapped Gift") ? p : {...p,coins:p.coins-50,inventory:[...p.inventory,"Wrapped Gift"]})}>{inventory.includes("Wrapped Gift") ? "Gift purchased" : "Buy wrapped gift"}</button></>}
                {place.name === "Flower Counter" && <><p>A bouquet of seasonal flowers. Price: 30 BC.</p><button className={optionClass} disabled={coins < 30 || inventory.includes("Flower Bouquet")} onClick={() => setProgress(p => p.coins < 30 || p.inventory.includes("Flower Bouquet") ? p : {...p,coins:p.coins-30,inventory:[...p.inventory,"Flower Bouquet"]})}>{inventory.includes("Flower Bouquet") ? "Bouquet purchased" : "Buy flowers"}</button></>}
                {Object.entries(personalQuests).filter(([name,q])=>q.place===place.name&&progress.personalQuests?.[name]==="started").map(([name,q])=><button key={name} className={optionClass} onClick={()=>{setProgress(p=>p.personalQuests?.[name]!=="started"?p:{...p,personalQuests:{...p.personalQuests,[name]:"found"}});setNotice(q.clue+" Return to "+name+".");dismissPlace();}}>Investigate: {q.title}</button>)}
                {place.name === "Home" && <button className={optionClass} onClick={() => enterRoom("home")}>Enter your home</button>}
                {place.name === "Bakery" && <button className={optionClass} onClick={() => enterRoom("bakery")}>Go inside the bakery</button>}
                {place.name === "Forest Trail" && <button className={optionClass} onClick={() => enterRoom("forest")}>Follow the forest trail</button>}
                {(place.name === "Exit" || place.name === "Return to Town") && <button className={optionClass} onClick={() => enterRoom("town")}>Step outside</button>}
                {place.name === "Birthday Album" && <button className={optionClass} onClick={() => { dismissPlace(); setShowAlbum(true); }}>Open your ending collection</button>}
                {place.name === "Writing Desk" && <><p>Your adventure journal records the stories you have discovered.</p><p>Current mission: {mission}</p>{Object.entries(personalQuests).filter(([name])=>progress.personalQuests?.[name]).map(([name,q])=><p key={name}>{q.title}: {progress.personalQuests?.[name]==="complete"?"Completed":progress.personalQuests?.[name]==="found"?"Return to "+name:"Investigate "+q.place}</p>)}<p>Festival stamps: {(progress.fairWins??[]).length}/3</p><p>Dinosaur friends: {(progress.dinosaurFriends??[]).length}/5</p><p>Forest relics: {(progress.forestTreasures??[]).length}/3 · {progress.forestChestOpened?"Chest opened":"Chest locked"}</p><p>Endings discovered: {completedEndings.length} / {allEndings.length}</p>{pendingTasks.map(({story,task}) => <p key={story.host}>{story.title}: {task[1]}</p>)}</>}
                {place.name === "Recipe Book" && <p>Lily's handwritten recipes include birthday cakes, cinnamon buns and berry pies. A note asks you to meet her in town for the birthday preparations.</p>}
                {place.name === "Wardrobe" && <><p className="font-bold">My Wardrobe</p><p>Change into your purchased outfits and accessories for free.</p>{!(progress.purchasedOutfits??[]).length&&!(progress.wardrobe??[]).length&&<p>Your wardrobe is empty. Visit the Clothing Counter at Birthday Market.</p>}{shopOutfits.filter(o=>(progress.purchasedOutfits??[]).includes(o.name)).map(o=><button key={o.name} className={optionClass} disabled={!party?.customColors||progress.equippedOutfit===o.name} onClick={()=>setProgress(p=>({...p,equippedOutfit:o.name}))}>{o.name}{progress.equippedOutfit===o.name?" — Equipped":""}</button>)}<button className={optionClass} onClick={()=>setProgress(p=>({...p,equippedOutfit:undefined}))}>Wear original outfit</button>{accessories.filter(a=>(progress.wardrobe??[]).includes(a.name)).map(a=><button key={a.name} className={optionClass} disabled={progress.accessory===a.name} onClick={()=>setProgress(p=>({...p,accessory:a.name}))}>{a.name}{progress.accessory===a.name?" — Equipped":""}</button>)}<button className={optionClass} onClick={()=>setProgress(p=>({...p,accessory:undefined}))}>Remove accessory</button></>}
                {place.name === "Bed" && <><p>Rest to restore all your energy. Exploring and talking never require energy.</p><button className={optionClass} onClick={() => { setProgress(p=>({...p,energy:100})); setNight(!night); dismissPlace(); }}>{night ? "Sleep until morning" : "Rest until nightfall"}</button></>}
                {festivalDate && place.name===festival.place && <section className="grid gap-2 rounded-xl border border-[#e5bd83] bg-[#49354b] p-3"><h3 className="font-bold">{festival.name}</h3><p>A seasonal celebration is taking place!</p><button className={optionClass} disabled={progress.seasonalClaims?.includes(festivalKey)} onClick={()=>setProgress(p=>p.seasonalClaims?.includes(festivalKey)?p:{...p,seasonalClaims:[...(p.seasonalClaims??[]),festivalKey],coins:p.coins+festival.reward})}>{progress.seasonalClaims?.includes(festivalKey)?"Festival gift claimed":festival.task+" (+"+festival.reward+" BC)"}</button></section>}
                {place.name==="Birthday Fair" && <div className="grid gap-3 rounded-xl border border-[#e5bd83] bg-[#49354b] p-3">
                  <h3 className="font-bold">Birthday Fair</h3>
                  <p>Win each game once to earn 50 BC and a festival stamp. Replay for fun!</p>
                  <p>Festival stamps: {(progress.fairWins??[]).length}/3</p>
                  <div className="grid grid-cols-3 gap-2">{(["rings","prize","memory"] as const).map(kind=><button key={kind} className={optionClass} onClick={()=>{setRingPosition(0);setFair({kind,target:Math.floor(Math.random()*3),step:0,phase:kind==="memory"?"show":"play",sequence:Array.from({length:4},()=>Math.floor(Math.random()*3))});}}>{kind==="rings"?"Ring toss":kind==="prize"?"Hidden prize":"Color memory"}{(progress.fairWins??[]).includes(kind)?" ✓":""}</button>)}</div>
                  {fair && <div className="grid gap-2 rounded-lg bg-black/20 p-3">
                    {fair.phase==="show" && <><p>Memorize: {fair.sequence.map(n=>["Rose","Gold","Blue"][n]).join(" → ")}</p><button className={optionClass} onClick={()=>setFair({...fair,phase:"play"})}>Ready</button></>}
                    {fair.phase==="play" && fair.kind==="rings" && <><p>Throw when the marker reaches the golden zone.</p><div className="relative h-8 rounded bg-[#77647d]"><div className="absolute left-[40%] h-full w-[20%] bg-[#e7c675]"/><div className="absolute top-0 h-full w-2 rounded bg-white" style={{left:`calc(${ringPosition}% - 4px)`}}/></div><button className={optionClass} onClick={()=>{const win=ringPosition>=40&&ringPosition<=60;setFair({...fair,phase:win?"won":"lost"});if(win)setProgress(p=>(p.fairWins??[]).includes("rings")?p:{...p,fairWins:[...(p.fairWins??[]),"rings"],coins:p.coins+50});}}>Throw ring</button></>}
                    {fair.phase==="play" && fair.kind!=="rings" && <><p>{fair.kind==="prize"?"Choose the box hiding the prize.":`Choose color ${fair.step+1}/4`}</p><div className="grid grid-cols-3 gap-2">{(fair.kind==="prize"?["Box A","Box B","Box C"]:["Rose","Gold","Blue"]).map((label,i)=><button key={label} className={optionClass} onClick={()=>{const correct=i===(fair.kind==="prize"?fair.target:fair.sequence[fair.step]);if(!correct){setFair({...fair,phase:"lost"});return;}if(fair.kind==="memory"&&fair.step<3){setFair({...fair,step:fair.step+1});return;}setFair({...fair,phase:"won"});setProgress(p=>(p.fairWins??[]).includes(fair.kind)?p:{...p,fairWins:[...(p.fairWins??[]),fair.kind],coins:p.coins+50});}}>{label}</button>)}</div></>}
                    {fair.phase==="won" && <p>Congratulations! First victory in this game earns 50 BC and a stamp.</p>}
                    {fair.phase==="lost" && <p>Try again! All games are free.</p>}
                  </div>}
                </div>}
                {place.name === "Square" && <div className="grid gap-3">
                  <p>Design your birthday celebration. All decorations are free to customize.</p>
                  <div className="overflow-hidden rounded-xl border border-[#d9ad83]">
                    <svg viewBox="0 0 320 170" className="w-full" role="img" aria-label="Birthday party decoration preview">
                      <rect width="320" height="170" fill={decorColors[progress.partyDecor?.Theme??"Garden"]}/>
                      <rect y="132" width="320" height="38" fill="#88755d"/>
                      {[35,65,255,285].map((x,i)=><g key={x}><path d={`M${x} 49L${x+5} 126`} stroke="#f5e6cf"/><ellipse cx={x} cy={35+(i%2)*14} rx="15" ry="20" fill={decorColors[progress.partyDecor?.Balloons??"Rose"]}/></g>)}
                      <path d="M15 12Q160 65 305 12" fill="none" stroke="#f3d6a2" strokeWidth="2"/>
                      {Array.from({length:9},(_,i)=><circle key={i} cx={30+i*32} cy={17+Math.sin(i*Math.PI/8)*24} r={progress.partyDecor?.Lights==="Lanterns"?6:progress.partyDecor?.Lights==="Candles"?3:4} fill="#fff1ad"/>)}
                      <rect x="90" y="112" width="140" height="45" rx="4" fill="#e8d0ba"/>
                      <rect x="123" y="81" width="74" height="32" rx="5" fill={decorColors[progress.partyDecor?.Cake??"Strawberry"]}/>
                      <rect x="123" y="81" width="74" height="9" rx="4" fill="#fff0d9"/>
                      {[140,160,180].map(x=><g key={x}><rect x={x} y="66" width="4" height="16" fill="#f4d8a1"/><ellipse cx={x+2} cy="63" rx="3" ry="5" fill="#f8c35e"/></g>)}
                      {[103,217].map(x=><g key={x}><rect x={x-5} y="101" width="10" height="13" fill="#9b765e"/>{[-7,0,7].map(d=><circle key={d} cx={x+d} cy={96-Math.abs(d)/2} r="5" fill={decorColors[progress.partyDecor?.Flowers??"Daisies"]}/>)}</g>)}
                    </svg>
                  </div>
                  {Object.entries(decorOptions).map(([category,options])=><div key={category}><p className="text-sm font-bold">{category}</p><div className="grid grid-cols-3 gap-1">{options.map(value=><button key={value} className={optionClass} aria-pressed={progress.partyDecor?.[category]===value} onClick={()=>setProgress(p=>({...p,partyDecor:{...p.partyDecor,[category]:value}}))}>{progress.partyDecor?.[category]===value?"✓ ":""}{value}</button>)}</div></div>)}
                  <button className={optionClass} disabled={!Object.keys(decorOptions).every(k=>!!progress.partyDecor?.[k])||progress.partyDecorRewarded} onClick={()=>setProgress(p=>p.partyDecorRewarded||!Object.keys(decorOptions).every(k=>!!p.partyDecor?.[k])?p:{...p,partyDecorRewarded:true,coins:p.coins+75})}>{progress.partyDecorRewarded?"Party ready — reward collected":"Finish decorating (+75 BC)"}</button>
                </div>}
                {place.name === "Bakery Counter" && <><p>Prepare a birthday cake by remembering the ingredient sequence.</p><button className={optionClass} onClick={()=>setBaking({recipe:Array.from({length:4},()=>["Flour","Eggs","Milk","Sugar"][Math.floor(Math.random()*4)]),step:0,phase:"memorize"})}>Play Cake Memory</button>
                {baking && <div className="my-3 rounded-xl border border-[#d9ad83] bg-[#40354c] p-3">
                  {baking.phase==="memorize" && <><p>Memorize this recipe:</p><p className="my-3 font-bold">{baking.recipe.join(" → ")}</p><button className={optionClass} onClick={()=>setBaking({...baking,phase:"play"})}>I'm ready</button></>}
                  {baking.phase==="play" && <><p>Ingredient {baking.step+1} of {baking.recipe.length}</p><div className="grid grid-cols-2 gap-2">{["Flour","Eggs","Milk","Sugar"].map(item=><button key={item} className={optionClass} onClick={()=>{if(item!==baking.recipe[baking.step]){setBaking({...baking,phase:"lost"});return;}if(baking.step+1===baking.recipe.length){setBaking({...baking,phase:"won"});setProgress(p=>p.bakingRewarded?p:{...p,bakingRewarded:true,coins:p.coins+60});}else setBaking({...baking,step:baking.step+1});}}>{item}</button>)}</div></>}
                  {baking.phase==="won" && <p>Perfect cake! Your first successful recipe earns 60 BC. You can replay for fun.</p>}
                  {baking.phase==="lost" && <p>Oops! The ingredients got mixed up. Start a new recipe to try again.</p>}
                  <button className={optionClass} onClick={()=>setBaking(null)}>Close minigame</button>
                </div>}</>}
                {place.name === "Birthday Market" && <button className={optionClass} onClick={()=>enterRoom("farm")}>Visit Birthday Farm</button>}
                {place.name==="Garden Plot" && <><p>Plant seeds for 5 BC. Crops mature after one minute.</p><button className={optionClass} disabled={!!progress.farmPlantedAt||progress.coins<5} onClick={()=>setProgress(p=>p.farmPlantedAt||p.coins<5?p:{...p,coins:p.coins-5,farmPlantedAt:Date.now()})}>Plant seeds (5 BC)</button><button className={optionClass} onClick={()=>setProgress(p=>p.farmPlantedAt&&Date.now()-p.farmPlantedAt>=60000?{...p,farmPlantedAt:undefined,farmProduce:(p.farmProduce??0)+3}:p)}>Harvest when ready</button><p>{progress.farmPlantedAt?"Seeds planted. Return after one minute.":"Plot ready for planting."}</p></>}
                {place.name==="Chicken Coop" && <><p>Feed the chicken for 5 BC to collect an egg. Available once per minute.</p><button className={optionClass} onClick={()=>setProgress(p=>p.coins<5||Date.now()-(p.farmFedAt??0)<60000?p:{...p,coins:p.coins-5,farmFedAt:Date.now(),farmProduce:(p.farmProduce??0)+1})}>Feed chicken and collect egg (5 BC)</button></>}
                {place.name==="Produce Stand" && <><p>Produce in basket: {progress.farmProduce??0}</p><button className={optionClass} disabled={!progress.farmProduce} onClick={()=>setProgress(p=>({...p,coins:p.coins+(p.farmProduce??0)*10,farmSold:(p.farmSold??0)+(p.farmProduce??0),farmProduce:0}))}>Sell produce (10 BC each)</button></>}
                {place.name === "Lake Dock" && <button className={optionClass} onClick={()=>enterRoom("beach")}>Follow the coastal path to Secret Beach</button>}
                {["Pink Shell","Pearl Shell","Golden Shell"].includes(place.name) && <button className={optionClass} disabled={progress.beachShells?.includes(place.name)} onClick={()=>setProgress(p=>p.beachShells?.includes(place.name)?p:{...p,beachShells:[...(p.beachShells??[]),place.name],coins:p.coins+15})}>{progress.beachShells?.includes(place.name)?"Collected":"Collect shell (+15 BC)"}</button>}
                {regionalFinales.filter(e=>(e.id==="ocean-promise"&&place.name==="Message Bottle"&&progress.beachWish==="return")||(e.id==="mountain-guardian"&&place.name==="Mountain Shrine"&&progress.mountainVow==="protect")||(e.id==="fairy-queen"&&place.name==="Fairy Ring"&&progress.mushroomChoice==="restore")||(e.id==="forgotten-birthday"&&place.name==="Forgotten Spirit"&&progress.forgottenChoice==="remember")||(e.id==="peaceful-farmer"&&place.name==="Produce Stand"&&(progress.farmSold??0)>=15)).map(e=><button key={e.id} className={optionClass} onClick={()=>finishRegionalFinale(e)}>{progress.completedEndings.includes(e.id)?"Replay ending: ":"Unlock ending: "}{e.name}</button>)}
                {place.name==="Message Bottle" && <>{(progress.beachShells?.length??0)<3?<p>Three shells are drawn on the bottle. Find them along the shore.</p>:progress.beachWish?<p>Your decision has been recorded.</p>:<><p>A forgotten birthday invitation lies inside. Return it to the village or keep it as a memory?</p><button className={optionClass} onClick={()=>setProgress(p=>p.beachWish?p:{...p,beachWish:"return",coins:p.coins+60})}>Return the invitation (+60 BC)</button><button className={optionClass} onClick={()=>setProgress(p=>p.beachWish?p:{...p,beachWish:"keep",coins:p.coins+40,energy:100})}>Keep the memory (+40 BC, restore energy)</button></>}</>}
                {place.name === "Lake Dock" && <div className="my-3 rounded-xl border border-[#8db9bc] bg-[#284452] p-4">
                  <h3 className="font-bold">Birthday Fishing</h3>
                  <div className="relative my-3 h-24 overflow-hidden rounded-lg bg-[#527f92]">
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-[#38677e]" />
                    <div className="absolute left-1/2 top-0 h-14 w-px bg-white/70" />
                    <div className={`absolute left-1/2 top-12 h-4 w-3 rounded-full border-2 border-white bg-red-400 ${fishing==="bite"?"animate-bounce":fishing==="waiting"?"animate-pulse":""}`} />
                  </div>
                  <p aria-live="polite">{fishing==="waiting"?"Wait for a bite...":fishing==="bite"?"BITE! Reel in now!":fishing==="missed"?"The fish got away. Try again!":fishing==="caught"?`You caught a ${fishName}! New species earn 30 BC.`:"Cast your line and watch the bobber."}</p>
                  <button className={optionClass} onClick={()=>{if(fishing==="waiting"){setFishing("missed");return;}if(fishing==="bite"){const roll=Math.random();const fish=roll<0.5?"Silver Minnow":roll<0.8?"Lake Perch":roll<0.95?"Rainbow Trout":"Golden Birthday Fish";setFishName(fish);setFishing("caught");setProgress(p=>(p.caughtFish??[]).includes(fish)?p:{...p,caughtFish:[...(p.caughtFish??[]),fish],coins:p.coins+30});return;}setFishing("waiting");}}>{fishing==="waiting"||fishing==="bite"?"Reel in":"Cast line"}</button>
                  <p className="mt-2 text-sm">Fish collection: {(progress.caughtFish??[]).length}/4</p>
                  <p className="text-sm">{(progress.caughtFish??[]).join(" · ")}</p>
                </div>}
                {night && ["Lake Dock","Quiet Clearing","Lantern Hollow"].includes(place.name) && (()=>{const memories:Record<string,[string,string]>={"Lake Dock":["A Lake of Stars","The stars shimmer across the water like tiny birthday candles."],"Quiet Clearing":["Firefly Waltz","Fireflies dance between the trees in a quiet celebration."],"Lantern Hollow":["A Lantern Wish","The lanterns glow as you make a wish for the year ahead."]};const [title,description]=memories[place.name];const done=(progress.moonlitMemories??[]).includes(title);return <div className="grid gap-2 rounded-xl border border-[#a6a2db] bg-[#34304e] p-3"><p className="font-bold">{title}</p><p>{description}</p><button className={optionClass} disabled={done} onClick={()=>setProgress(p=>(p.moonlitMemories??[]).includes(title)?p:{...p,moonlitMemories:[...(p.moonlitMemories??[]),title],coins:p.coins+25})}>{done?"Memory collected":"Collect memory (+25 BC)"}</button></div>;})()}
                {place.name === "Lake Dock" && (progress.lantern ? <p>{progress.lantern === "lit" ? "Your lantern flickers. Its light points toward the forest after dark." : "You already have the lantern. Theo might know how to light it."}</p> : (
                  <button className={optionClass} onClick={() => setProgress((previous) => ({ ...previous, lantern: previous.lantern ?? "found" }))}>Pick up the unlit lantern</button>
                ))}
                {place.name==="Quiet Clearing" && progress.personalQuests?.Theo==="complete" && <div className="grid gap-2 rounded-xl border border-[#a9b985] bg-[#354a3c] p-3">
                  <h3 className="font-bold">Jurassic Friends</h3>
                  <p>Search for prehistoric visitors and offer their favorite food. No cages needed!</p>
                  <button className={optionClass} disabled={dinoEncounter!==null} onClick={()=>{const n=Math.random();setDinoEncounter(n<.4?0:n<.7?1:n<.85?2:n<.95?3:4);setDinoResult("");}}>Look for dinosaurs</button>
                  {dinoEncounter!==null && <><p>A {dinosaurSpecies[dinoEncounter].name} appears!</p><div className="grid grid-cols-3 gap-2">{["Berries","Leaves","Fish"].map(food=><button key={food} className={optionClass} onClick={()=>{const d=dinosaurSpecies[dinoEncounter];if(food===d.food){setDinoResult(d.name+" trusts you!");setProgress(p=>(p.dinosaurFriends??[]).includes(d.name)?p:{...p,dinosaurFriends:[...(p.dinosaurFriends??[]),d.name],coins:p.coins+d.reward});}else setDinoResult("The dinosaur wanders away. Try a different food next time.");setDinoEncounter(null);}}>{food}</button>)}</div></>}
                  <p aria-live="polite">{dinoResult}</p><p>Prehistoric collection: {(progress.dinosaurFriends??[]).length}/5</p>
                  {dinosaurSpecies.map(d=><p key={d.name} className="text-sm">{(progress.dinosaurFriends??[]).includes(d.name)?d.name+" · Befriended":"Unknown species"}</p>)}
                </div>}
                {place.name==="Fairy Ring" && progress.mushroomChoice && <button className={optionClass} onClick={()=>enterRoom("forgotten")}>Follow the forgotten road</button>}
                {["Dusty Album","Broken Clock"].includes(place.name) && <><p>{place.name==="Dusty Album"?"Every birthday photograph has faded except one.":"The clock stopped on the day the last birthday was celebrated."}</p><button className={optionClass} disabled={progress.forgottenClues?.includes(place.name)} onClick={()=>setProgress(p=>p.forgottenClues?.includes(place.name)?p:{...p,forgottenClues:[...(p.forgottenClues??[]),place.name],coins:p.coins+20})}>{progress.forgottenClues?.includes(place.name)?"Clue recorded":"Record clue (+20 BC)"}</button></>}
                {place.name==="Forgotten Spirit" && <>{(progress.forgottenClues?.length??0)<2?<p>I cannot remember my last birthday. Please find the album and clock.</p>:progress.forgottenChoice?<p>Thank you for remembering me.</p>:<><p>The spirit remembers a celebration that never happened. Will you preserve its memory or help it move on?</p><button className={optionClass} onClick={()=>setProgress(p=>p.forgottenChoice?p:{...p,forgottenChoice:"remember",coins:p.coins+80})}>Preserve the memory (+80 BC)</button><button className={optionClass} onClick={()=>setProgress(p=>p.forgottenChoice?p:{...p,forgottenChoice:"release",coins:p.coins+60,energy:100})}>Help the spirit move on (+60 BC, restore energy)</button></>}</>}
                {place.name==="Trail Sign" && <button className={optionClass} onClick={()=>enterRoom("mushroom")}>Follow the glowing mushroom trail</button>}
                {["Mooncap","Sunspore"].includes(place.name) && <button className={optionClass} disabled={progress.mushroomFinds?.includes(place.name)} onClick={()=>setProgress(p=>p.mushroomFinds?.includes(place.name)?p:{...p,mushroomFinds:[...(p.mushroomFinds??[]),place.name],coins:p.coins+20})}>{progress.mushroomFinds?.includes(place.name)?"Collected":"Gather ingredient (+20 BC)"}</button>}
                {place.name==="Fairy Ring" && <>{(progress.mushroomFinds?.length??0)<2?<p>The fairy ring needs Mooncap and Sunspore.</p>:progress.mushroomChoice?<p>The forest remembers your choice.</p>:<><p>Use the ingredients to restore the fairy ring or study their magic.</p><button className={optionClass} onClick={()=>setProgress(p=>p.mushroomChoice?p:{...p,mushroomChoice:"restore",coins:p.coins+50,energy:100})}>Restore the ring (+50 BC, restore energy)</button><button className={optionClass} onClick={()=>setProgress(p=>p.mushroomChoice?p:{...p,mushroomChoice:"study",coins:p.coins+75})}>Study the magic (+75 BC)</button></>}</>}
                {place.name==="Trail Sign" && <div className="grid gap-2"><p>Forest treasure hunt: {(progress.forestTreasures??[]).length}/3</p>{forestTreasures.map(t=><p key={t.name}>{(progress.forestTreasures??[]).includes(t.name)?"Found: "+t.name:t.clue}</p>)}<p>Find all three relics and return to Lantern Hollow to unlock the treasure chest.</p></div>}
                {forestTreasures.filter(t=>t.place===place.name).map(t=><div key={t.name} className="grid gap-2"><p>{(progress.forestTreasures??[]).includes(t.name)?"You already searched this spot.":"Something glimmers nearby."}</p><button className={optionClass} disabled={(progress.forestTreasures??[]).includes(t.name)} onClick={()=>setProgress(p=>(p.forestTreasures??[]).includes(t.name)?p:{...p,forestTreasures:[...(p.forestTreasures??[]),t.name],coins:p.coins+t.reward})}>{(progress.forestTreasures??[]).includes(t.name)?"Collected: "+t.name:"Search for treasure (+"+t.reward+" BC)"}</button></div>)}
                {place.name==="Lantern Hollow" && <div className="grid gap-2"><p>Ancient treasure chest — {(progress.forestTreasures??[]).length}/3 relics</p><button className={optionClass} disabled={progress.forestChestOpened||!forestTreasures.every(t=>(progress.forestTreasures??[]).includes(t.name))} onClick={()=>setProgress(p=>p.forestChestOpened||!forestTreasures.every(t=>(p.forestTreasures??[]).includes(t.name))?p:{...p,forestChestOpened:true,coins:p.coins+100})}>{progress.forestChestOpened?"Chest opened":"Unlock treasure chest (+100 BC)"}</button></div>}
                {place.name==="Trail Sign" && <button className={optionClass} onClick={()=>enterRoom("mountain")}>Follow the mountain trail</button>}
                {place.name==="Return to Forest" && <button className={optionClass} onClick={()=>enterRoom("forest")}>Return to the Lantern Woods</button>}
                {["Blue Crystal","Violet Crystal"].includes(place.name) && <button className={optionClass} disabled={progress.mountainCrystals?.includes(place.name)} onClick={()=>setProgress(p=>p.mountainCrystals?.includes(place.name)?p:{...p,mountainCrystals:[...(p.mountainCrystals??[]),place.name],coins:p.coins+25})}>{progress.mountainCrystals?.includes(place.name)?"Collected":"Collect crystal (+25 BC)"}</button>}
                {place.name==="Mountain Shrine" && <>{(progress.mountainCrystals?.length??0)<2?<p>Two crystals are missing from the shrine.</p>:progress.mountainVow?<p>The shrine remembers your promise.</p>:<><p>Promise to protect the mountain or follow its call to adventure.</p><button className={optionClass} onClick={()=>setProgress(p=>p.mountainVow?p:{...p,mountainVow:"protect",coins:p.coins+60})}>Protect the mountain (+60 BC)</button><button className={optionClass} onClick={()=>setProgress(p=>p.mountainVow?p:{...p,mountainVow:"explore",coins:p.coins+40,energy:100})}>Seek adventure (+40 BC, restore energy)</button></>}</>}
                {place.name === "Hidden Grove" && <div className="grid gap-3">
                  {!progress.archiveRead || !progress.forestChestOpened ? <p>Ancient letters cover the gate. Read the village archive and unlock the forest treasure chest to understand them.</p> : progress.forestWish ? <p>{progress.forestWish==="share"?"Your wish belongs to the whole village.":"You carry a private wish for your next adventure."}</p> : <>
                    <p>A glowing tree offers one birthday wish. Will you share its magic or keep it for yourself?</p>
                    <button className={optionClass} onClick={()=>setProgress(p=>p.forestWish?p:{...p,forestWish:"share",coins:p.coins+50,relationships:{...p.relationships,Lily:Math.min(100,(p.relationships?.Lily??0)+10)}})}>Share the wish (+50 BC)</button>
                    <button className={optionClass} onClick={()=>setProgress(p=>p.forestWish?p:{...p,forestWish:"keep",energy:100,coins:p.coins+75})}>Keep the wish (+75 BC, restore energy)</button>
                  </>}
                </div>}
                {place.name === "Lantern Hollow" && (night && progress.lantern === "lit" ? (
                  <>
                    <p>Salem steps out of the trees. “You followed the lantern. The path beyond this arch only admits animals.”</p>
                    {form === "cat" && <button className={optionClass} onClick={() => { dismissPlace(); setRoom("town"); enterAnimalKingdom(); }}>Follow Salem into the Animal Kingdom</button>}
                  </>
                ) : <p>{night ? "Something is hidden here. Bring a light from the lake." : "The trees cast a strange shadow. Come back after dark."}</p>)}
                <button className={optionClass} onClick={dismissPlace}>Keep exploring</button>
              </div>
            </section>
          )}

          {nearby && !place && !activeNPC && !activeEnding && (
            <div className="pointer-events-none absolute left-1/2 top-[32%] sm:top-[22%] -translate-x-1/2 rounded-lg bg-[#29283d] px-5 py-3 text-sm">
              {nearby}
            </div>
          )}

          {transforming && (
            <div className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center rounded-xl bg-[#44244f]/90">

              <img
                src="/assets/effects/magic-ring.png"
                alt="Magic"
                className="absolute h-56 w-56 animate-spin object-contain"
              />

              <img
                src={
                  form === "cat"
                    ? "/assets/animals/player-cat.png"
                    : "/assets/characters/preset-1.png"
                }
                alt="Transformation"
                className="relative h-28 w-28 animate-pulse object-contain"
              />

              <p className="relative mt-5 text-xl font-bold">
                ✦ Magical Transformation ✦
              </p>

            </div>
          )}

          {activeNPC && (
            <div className="absolute inset-0 z-30 flex items-end justify-center overflow-y-auto bg-black/40 px-3 pb-16 pt-24 sm:px-6">

              <div className="max-h-full w-full max-w-3xl overflow-y-auto rounded-xl border-2 border-[#d9ad83] bg-[#29283d] p-4">
                {birthdayYear!==null&&birthdayGifts.filter(g=>g.name===activeNPC.name).map(g=>{const received=(progress.birthdayKeepsakes?.[String(birthdayYear)]??[]).includes(g.gift);return <section key={g.gift} className="mb-3 rounded-lg border border-[#e5bd83] bg-[#49354b] p-3"><img src={birthdayGiftArt[g.gift]} alt={g.gift} width={72} height={72} className="float-right ml-2 [image-rendering:pixelated]"/><p className="font-bold">Happy birthday!</p><p>{g.line}</p><button className={buttonClass} disabled={received} onClick={()=>{if(!party||birthdayDays(party.birthday,new Date())!==0)return;setProgress(p=>{const year=String(birthdayYear),items=p.birthdayKeepsakes?.[year]??[];return items.includes(g.gift)?p:{...p,birthdayKeepsakes:{...p.birthdayKeepsakes,[year]:[...items,g.gift]}};});}}>{received?"Gift received":"Accept "+g.gift}</button></section>;})}
                {preparationOpen&&preparationTasks.filter(t=>t.name===activeNPC.name).map(t=><section key={t.name} className="mb-3 rounded-lg border border-[#d9ad83]/50 p-3"><p>{t.line}</p><button className={buttonClass} disabled={prepared.includes(t.name)} onClick={()=>setProgress(p=>{const done=p.birthdayPreparations?.[preparationYear]??[];return done.includes(t.name)?p:{...p,birthdayPreparations:{...p.birthdayPreparations,[preparationYear]:[...done,t.name]}};})}>{prepared.includes(t.name)?"Ready!":t.task}</button></section>)}

                <div className="mb-4 flex items-center gap-4 rounded-xl border border-[#d9ad83]/40 bg-gradient-to-br from-[#48364e] to-[#25243b] p-3">

                  <div className="relative shrink-0">
                  <img
                    key={activeNPC.image}
                    src={`/assets/${activeNPC.image}.png`}
                    alt={activeNPC.name}
                    className="h-28 w-28 shrink-0 object-contain [image-rendering:pixelated] sm:h-40 sm:w-40" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback="1";e.currentTarget.src="/assets/characters/preset-5.png";}}}
                  />
                  {(() => {
                    const line=message.toLowerCase();
                    const moods:Record<string,string[]>={Happy:["♪","Joy"],Shy:["…","Shy"],Funny:["♪","Playful"],Quiet:["…","Calm"],Adventurous:["✦","Curious"],Mysterious:["✦","Mysterious"]};
                    const reaction=/thank|favorite|grateful|love|memories/.test(line)?["♥","Affection"]: /surprise|secret|discover|mystery/.test(line)?["✦","Curiosity"]: /nervous|quiet|peaceful/.test(line)?["…","Thoughtful"]: /happy|excited|celebrat|joke|glad/.test(line)?["♪","Joy"]: activeNPC.guest ? (moods[activeNPC.personality??"Happy"]??["♪","Friendly"]):["…","Talking"];
                    return <span key={message+reaction[1]} role="img" aria-label={reaction[1]} title={reaction[1]} className="absolute right-0 top-0 rounded-lg border-2 border-[#d9ad83] bg-[#29283d] px-2 py-1 text-xl text-[#f5d5a3] motion-safe:animate-bounce">{reaction[0]}</span>;
                  })()}
                  </div>

                  <div>

                    <h2 className="text-xl font-bold">
                      {activeNPC.name}
                    </h2>

                    <p className="mt-2 text-[#e6d4c7]">
                      {message ||
                        (activeNPC.guest && party ? `${party.name}, ${(guestLines[activeNPC.personality ?? "Happy"] ?? guestLines.Happy)[0]}` : animalGreetings[activeNPC.name]) ||
                        `Hello! I'm ${activeNPC.name}.`}
                    </p>

                  </div>

                </div>

                {world==="town" && <div className="mb-3 rounded-lg bg-[#40354c] p-3">
                  <p>Friendship: {progress.relationships?.[relationshipKey(activeNPC)]??0}/100 · {friendshipLevel(progress.relationships?.[relationshipKey(activeNPC)]??0)}</p>
                  {activeNPC.guest && <button className={optionClass} onClick={()=>setMessage((guestLines[activeNPC.personality ?? "Happy"] ?? guestLines.Happy)[1])}>Ask about their day</button>}
                  {activeNPC.guest && (() => {
                    const trust = progress.relationships?.[relationshipKey(activeNPC)] ?? 0;
                    const bond = trust >= 80 ? "Best friends" : trust >= 40 ? "Close friends" : trust >= 15 ? "Getting closer" : "Getting to know each other";
                    return <div className="grid gap-2 rounded-lg border border-[#d9ad83]/40 p-3">
                      <p className="text-sm font-bold">{bond}</p>
                      <div role="progressbar" aria-label="Friendship" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.max(0,Math.min(100,trust))} className="h-2 overflow-hidden rounded bg-[#29283d]"><div className="h-full bg-[#d99da5]" style={{width: Math.max(0,Math.min(100,trust))+"%"}} /></div>
                      <button className={optionClass} onClick={()=>setMessage(trust>=80?"Whatever happens, I hope we keep making memories together.":trust>=40?"I feel like I can really be myself around you.":trust>=15?"I'm glad we've had time to get to know each other.":"I hope we get to spend more time together.")}>Talk about your friendship</button>
                      {trust>=40 && <button className={optionClass} onClick={()=>setMessage(activeNPC.relationship==="Family"?"Being here together feels like home.":activeNPC.relationship==="Partner"?"Sharing this adventure with you makes it special.":"I'm grateful our paths crossed.")}>Share a special memory</button>}
                    </div>;
                  })()}
                  {(progress.relationships?.[relationshipKey(activeNPC)]??0)>=40 && <button className={optionClass} onClick={()=>setMessage((!activeNPC.guest && friendshipSecrets[activeNPC.name]) || "I'm really glad we became friends.")}>Share a personal story</button>}
                  {!activeNPC.guest && personalQuests[activeNPC.name] && (progress.relationships?.[relationshipKey(activeNPC)]??0)>=40 && <button className={optionClass} disabled={!!progress.personalQuests?.[activeNPC.name] && progress.personalQuests?.[activeNPC.name]!=="found"} onClick={()=>{const name=activeNPC.name;const quest=personalQuests[name];const status=progress.personalQuests?.[name];setProgress(p=>p.personalQuests?.[name]==="found"?{...p,coins:p.coins+quest.reward,personalQuests:{...p.personalQuests,[name]:"complete"}}:!p.personalQuests?.[name]?{...p,personalQuests:{...p.personalQuests,[name]:"started"}}:p);setMessage(status==="found"?"You found it! Thank you for helping me.":`Investigate ${quest.place} and return to me.`);}}>{progress.personalQuests?.[activeNPC.name]==="complete"?"Quest completed":progress.personalQuests?.[activeNPC.name]==="found"?"Report your discovery":progress.personalQuests?.[activeNPC.name]==="started"?"Investigation in progress":personalQuests[activeNPC.name].title}</button>}
                  {!activeNPC.guest && secretFinales.filter(e=>e.host===activeNPC.name&&progress.personalQuests?.[e.host]==="complete").map(e=><div key={e.id} className="grid gap-2"><p>Your discovery opens a new possibility. What will you do?</p><button className={optionClass} onClick={()=>finishSecretFinale(e)}>{e.choice}</button><button className={optionClass} onClick={()=>setMessage("We can decide another day. Your other adventures are still waiting.")}>Keep exploring for now</button></div>)}
                  {(progress.relationships?.[relationshipKey(activeNPC)]??0)>=60 && <button className={optionClass} disabled={(progress.friendshipMemories??[]).includes(relationshipKey(activeNPC))} onClick={()=>{const key=relationshipKey(activeNPC);setProgress(p=>(p.friendshipMemories??[]).includes(key)||(p.relationships?.[key]??0)<60?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),key],coins:p.coins+40});setMessage("Let's make a birthday memory together. Here is a little gift for your next adventure!");}}>Make a birthday memory (+40 BC)</button>}
                  {(progress.relationships?.[relationshipKey(activeNPC)]??0)>=80 && <button className={optionClass} onClick={()=>setMessage("Whatever adventure you choose, you'll always have a friend here.")}>Promise to stay friends</button>}
                  <div className="my-2 h-2 overflow-hidden rounded-full bg-black/30"><div className="h-full bg-[#d99bb5]" style={{width:`${progress.relationships?.[relationshipKey(activeNPC)]??0}%`}} /></div>
                  <button className={optionClass} disabled={(progress.greeted??[]).includes(relationshipKey(activeNPC))} onClick={()=>{const key=relationshipKey(activeNPC);setProgress(p=>(p.greeted??[]).includes(key)?p:{...p,greeted:[...(p.greeted??[]),key],relationships:{...p.relationships,[key]:Math.min(100,(p.relationships?.[key]??0)+10)}});setMessage("It's lovely to spend some time together.");}}>Get to know each other (+10 friendship)</button>
                  {activeNPC.guest && activeNPC.relationship==="Friend" && (progress.relationships?.[relationshipKey(activeNPC)]??0)>=80 && (()=>{const friend=relationshipKey(activeNPC);const interest=progress.romanceInterests?.[friend];const preferences:Record<string,string>={Happy:"Celebrating together",Shy:"Gentle conversations",Funny:"Sharing laughter",Quiet:"Peaceful moments",Adventurous:"Exploring together",Mysterious:"Discovering secrets"};const preference=preferences[activeNPC.personality??"Happy"]??preferences.Happy;const sharedMemory=(progress.friendshipMemories??[]).includes("celebration:"+friend)||(progress.friendshipMemories??[]).includes("moonlit:"+friend);const compatible=sharedMemory&&progress.personalQuests?.["guest-quest:"+friend]==="complete";return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Something more?</p><p className="text-xs">Enjoys: {preference}</p><p className="text-xs">{compatible?"You have built a meaningful connection.":"Complete their personal quest and share a special memory before asking about dating."}</p>{interest==="together"?<p>You're dating.</p>:interest==="interested"?<><p>I'd like to explore this together, if you feel the same.</p><button className={optionClass} onClick={()=>setProgress(p=>({...p,romanceInterests:{...p.romanceInterests,[friend]:"together"}}))}>Start dating</button><button className={optionClass} onClick={()=>setProgress(p=>{const interests={...p.romanceInterests};delete interests[friend];return {...p,romanceInterests:interests};})}>Stay friends</button></>:<button className={optionClass} disabled={!compatible} onClick={()=>setProgress(p=>({...p,romanceInterests:{...p.romanceInterests,[friend]:"interested"}}))}>Ask about dating</button>}</div>;})()}
                  {activeNPC.guest && (activeNPC.relationship==="Partner" || progress.romanceInterests?.[relationshipKey(activeNPC)]==="together") && (progress.relationships?.[relationshipKey(activeNPC)]??0)>=60 && (()=>{const friend=relationshipKey(activeNPC);const key="partner-date:"+friend;const done=(progress.friendshipMemories??[]).includes(key);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] bg-[#493044] p-3"><p className="font-bold">A Birthday Date</p><p>Spend a special moment with your partner.</p><button className={optionClass} disabled={done} onClick={()=>{setProgress(p=>(p.friendshipMemories??[]).includes(key)||(p.relationships?.[friend]??0)<60?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),key],relationships:{...p.relationships,[friend]:Math.min(100,(p.relationships?.[friend]??0)+15)}});setMessage("I'm so happy we get to celebrate together. Happy birthday, my love!");}}>{done?"Birthday date remembered":"Invite your partner on a date"}</button></div>;})()}
                  {activeNPC.guest && (activeNPC.relationship==="Partner" || progress.romanceInterests?.[relationshipKey(activeNPC)]==="together") && (progress.friendshipMemories??[]).includes("partner-date:"+relationshipKey(activeNPC)) && (()=>{const friend=relationshipKey(activeNPC);const chosen=progress.partnerDateLocations?.[friend];const dates:Record<string,string>={"Secret Beach":"Let's watch the waves together.","Lantern Woods":"A peaceful walk beneath the lanterns sounds lovely.","Birthday Cafe":"Let's share a birthday treat together."};return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Plan a second date</p>{chosen?<p>Date planned: {chosen}</p>:Object.entries(dates).map(([location,line])=><button key={location} className={optionClass} onClick={()=>{setProgress(p=>p.partnerDateLocations?.[friend]?p:{...p,partnerDateLocations:{...p.partnerDateLocations,[friend]:location}});setMessage(line+" Date planned!");}}>{location}</button>)}</div>;})()}
                  {activeNPC.guest && (activeNPC.relationship==="Partner" || progress.romanceInterests?.[relationshipKey(activeNPC)]==="together") && (progress.relationships?.[relationshipKey(activeNPC)]??0)>=80 && (progress.friendshipMemories??[]).includes("destination-date:"+relationshipKey(activeNPC)) && (()=>{const friend=relationshipKey(activeNPC);const key="love-confession:"+friend;const done=(progress.friendshipMemories??[]).includes(key);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">A heartfelt confession</p>{done?<p>A promise to remember.</p>:<><p>Would you like to tell your partner how you feel?</p><button className={optionClass} onClick={()=>{setProgress(p=>(p.friendshipMemories??[]).includes(key)?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),key],relationshipAnniversaries:{...p.relationshipAnniversaries,[friend]:new Date().toISOString().slice(0,10)}});setMessage("I love you too. Thank you for sharing your special day with me.");}}>Tell them you love them</button><button className={optionClass} onClick={()=>setMessage("There's no rush. I'm happy just being here with you.")}>Maybe another time</button></>}</div>;})()}
                  {activeNPC.guest && (activeNPC.relationship==="Partner" || progress.romanceInterests?.[relationshipKey(activeNPC)]==="together") && (()=>{const friend=relationshipKey(activeNPC);const item=["Happy","Shy","Quiet"].includes(activeNPC.personality??"Happy")?"Flower Bouquet":"Wrapped Gift";const key="romantic-gift:"+friend;const done=(progress.friendshipMemories??[]).includes(key);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p>Favorite romantic gift: {item}</p><button className={optionClass} disabled={done||!inventory.includes(item)} onClick={()=>{setProgress(p=>{const index=p.inventory.indexOf(item);if(index<0||(p.friendshipMemories??[]).includes(key))return p;return {...p,inventory:p.inventory.filter((_,i)=>i!==index),friendshipMemories:[...(p.friendshipMemories??[]),key],relationships:{...p.relationships,[friend]:Math.min(100,(p.relationships?.[friend]??0)+20)}};});setMessage("You remembered my favorite gift!");}}>{done?"Romantic gift remembered":"Give romantic gift (up to +20 relationship)"}</button></div>;})()}
                  {activeNPC.guest && (activeNPC.relationship==="Partner" || progress.romanceInterests?.[relationshipKey(activeNPC)]==="together") && (()=>{const friend=relationshipKey(activeNPC);const memories=progress.friendshipMemories??[];if(!memories.includes("love-confession:"+friend))return null;const milestones=[["partner-date:","First birthday date"],["destination-date:","Special destination date"],["love-confession:","Declaration of love"],["romantic-gift:","Favorite romantic gift"],["engagement:","Engagement"],["wedding:","Wedding day"]];return <details className="rounded-xl border border-[#d9a4b9] p-3"><summary className="cursor-pointer font-bold">Our story</summary>{progress.relationshipAnniversaries?.[friend]&&<p className="text-xs">Love confession date: {progress.relationshipAnniversaries[friend]}</p>}{milestones.map(([prefix,title])=><p key={prefix}>{memories.includes(prefix+friend)?"✓ ":"○ "}{title}</p>)}</details>;})()}
                  {activeNPC.guest && (activeNPC.relationship==="Partner" || progress.romanceInterests?.[relationshipKey(activeNPC)]==="together") && (()=>{const friend=relationshipKey(activeNPC);const date=progress.relationshipAnniversaries?.[friend];const today=new Date().toISOString().slice(0,10);if(!date||today<=date||date.slice(5)!==today.slice(5))return null;const key="anniversary:"+today.slice(0,4)+":"+friend;const done=(progress.friendshipMemories??[]).includes(key);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Happy Anniversary!</p><button className={optionClass} disabled={done} onClick={()=>{setProgress(p=>(p.friendshipMemories??[]).includes(key)?p:{...p,coins:p.coins+100,friendshipMemories:[...(p.friendshipMemories??[]),key]});setMessage("Another year of wonderful memories together. Happy anniversary!");}}>{done?"Anniversary celebrated":"Celebrate together (+100 BC)"}</button></div>;})()}
                  {activeNPC.guest && (activeNPC.relationship==="Partner" || progress.romanceInterests?.[relationshipKey(activeNPC)]==="together") && (()=>{const friend=relationshipKey(activeNPC);const memories=progress.friendshipMemories??[];if((progress.relationships?.[friend]??0)<100||!memories.includes("love-confession:"+friend)||!memories.includes("romantic-gift:"+friend))return null;const key="engagement:"+friend;const done=memories.includes(key);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">A promise for the future</p>{done?<p>Engaged!</p>:<><label><input type="checkbox" checked={!!progress.adultMarriageConfirmed?.[friend]} onChange={e=>{const checked=e.target.checked;setProgress(p=>({...p,adultMarriageConfirmed:{...p.adultMarriageConfirmed,[friend]:checked}}));}}/> Both characters are adults (18+).</label><p>Engagement ring: 200 BC</p><button className={optionClass} disabled={!progress.adultMarriageConfirmed?.[friend]||coins<200} onClick={()=>{setProgress(p=>!p.adultMarriageConfirmed?.[friend]||p.coins<200||(p.friendshipMemories??[]).includes(key)?p:{...p,coins:p.coins-200,friendshipMemories:[...(p.friendshipMemories??[]),key]});setMessage("Yes! Let's make more wonderful memories together.");}}>Propose marriage</button><button className={optionClass} onClick={()=>setMessage("We can enjoy our time together without getting married.")}>Not now</button></>}</div>;})()}
                  {activeNPC.guest && (()=>{const friend=relationshipKey(activeNPC);if(!progress.adultMarriageConfirmed?.[friend]||!(progress.friendshipMemories??[]).includes("engagement:"+friend))return null;const plan=progress.weddingPlans?.[friend]??{theme:"Garden",guests:"Close friends"};const done=(progress.friendshipMemories??[]).includes("wedding:"+friend);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Wedding planning</p>{done?<p>Wedding celebrated!</p>:<><label>Theme <select className="bg-[#493044]" value={plan.theme} onChange={e=>{const theme=e.target.value;setProgress(p=>({...p,weddingPlans:{...p.weddingPlans,[friend]:{...(p.weddingPlans?.[friend]??plan),theme}}}));}}>{["Garden","Starlight","Seaside"].map(t=><option key={t}>{t}</option>)}</select></label><label>Guests <select className="bg-[#493044]" value={plan.guests} onChange={e=>{const guests=e.target.value;setProgress(p=>({...p,weddingPlans:{...p.weddingPlans,[friend]:{...(p.weddingPlans?.[friend]??plan),guests}}}));}}>{["Close friends","All birthday guests","Just us"].map(t=><option key={t}>{t}</option>)}</select></label><button className={optionClass} onClick={()=>{setProgress(p=>({...p,weddingPlans:{...p.weddingPlans,[friend]:plan}}));setMessage("Your wedding plan is saved. Theme: "+plan.theme+". Guests: "+plan.guests+".");}}>Save wedding plan</button></>}</div>;})()}
                  {activeNPC.guest && progress.adultMarriageConfirmed?.[relationshipKey(activeNPC)] && (progress.friendshipMemories??[]).includes("wedding:"+relationshipKey(activeNPC)) && <button className={optionClass} onClick={()=>{setProgress(p=>p.completedEndings.includes(marriageEnding.id)?p:{...p,coins:p.coins+75,completedEndings:[...p.completedEndings,marriageEnding.id]});closeDialogue();setActiveEnding(marriageEnding);dialogueOpen.current=true;}}>Begin our new chapter</button>}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && <div className="rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Stage reputation: {progress.dramaReputation??0}</p><p>{(progress.dramaReputation??0)>=25?"The cast trusts your judgment.":(progress.dramaReputation??0)<0?"Rumors are spreading about your dramatic accusations.":"The cast is curious about your next decision."}</p></div>}
                  {!activeNPC.guest && ["Oliver","Luna","Lily"].includes(activeNPC.name) && progress.dramaReputation!==undefined && (()=>{const name=activeNPC.name;const rep=progress.dramaReputation??0;const key="drama-reconcile:"+name;const done=(progress.friendshipMemories??[]).includes(key);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Town rumors</p><p>{rep<0?(name==="Luna"?"Perhaps we should hear everyone out before judging.":name==="Oliver"?"The cast is still talking about the accusation.":"Kindness could help put things right."):rep>=25?"Everyone appreciates how you helped the cast.":"The latest performance has everyone talking."}</p>{rep<0&&!done&&<button className={optionClass} onClick={()=>{setProgress(p=>(p.dramaReputation??0)>=0||(p.friendshipMemories??[]).includes(key)?p:{...p,dramaReputation:Math.min(0,(p.dramaReputation??0)+5),friendshipMemories:[...(p.friendshipMemories??[]),key]});setMessage("Thank you for listening and helping clear up the misunderstanding.");}}>Listen and clear up the rumors (+5 reputation)</button>}</div>;})()}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && dramaFinales.filter(e=>e.id==="beloved-star"?(progress.dramaReputation??0)>=25:(progress.dramaReputation??0)<=-15).map(e=><div key={e.id} className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p>{e.id==="beloved-star"?"The cast invites you to direct a new birthday show.":"Hazel offers you the leading role in a scandalous comedy."}</p><button className={optionClass} onClick={()=>{setProgress(p=>p.completedEndings.includes(e.id)?p:{...p,coins:p.coins+75,completedEndings:[...p.completedEndings,e.id]});closeDialogue();setActiveEnding(e);dialogueOpen.current=true;}}>{e.id==="beloved-star"?"Direct the birthday show":"Embrace your dramatic reputation"}</button></div>)}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Birthday Town Theatre — Rehearsals</p>{[{id:"comedy",title:"Rehearse a comedy",line:"The cast bursts into laughter as you deliver the final line."},{id:"mystery",title:"Rehearse a mystery",line:"You reveal the missing clue and the cast applauds."},{id:"musical",title:"Rehearse a musical",line:"The cast joins your birthday chorus."}].map(act=>{const key="theatre-rehearsal:"+act.id;const done=(progress.friendshipMemories??[]).includes(key);return <button key={act.id} className={optionClass} disabled={done} onClick={()=>{setProgress(p=>(p.friendshipMemories??[]).includes(key)?p:{...p,coins:p.coins+20,friendshipMemories:[...(p.friendshipMemories??[]),key]});setMessage(act.line);}}>{act.title}{done?" — Completed":" (+20 BC)"}</button>;})}<p>Rehearsals completed: {(progress.friendshipMemories??[]).filter(k=>k.startsWith("theatre-rehearsal:")).length}/3</p></div>}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && (progress.friendshipMemories??[]).includes("anime-awakening") && <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Star Magic Academy</p><p>Your birthday wish has awakened a rare magic. Learn to protect the light of Birthday Town.</p><button className={optionClass} disabled={(progress.friendshipMemories??[]).includes("anime-training")} onClick={()=>{setProgress(p=>(p.friendshipMemories??[]).includes("anime-training")?p:{...p,coins:p.coins+50,friendshipMemories:[...(p.friendshipMemories??[]),"anime-training"],mission:"Discover the secrets of star magic"});setMessage("You mastered your first spell: Starlight Shield!");}}>Learn Starlight Shield (+50 BC)</button></div>}
                  {!activeNPC.guest && (progress.friendshipMemories??[]).includes("anime-training") && [{id:"fire",teacher:"Hazel",spell:"Ember Spark"},{id:"water",teacher:"Luna",spell:"Tidal Wave"},{id:"nature",teacher:"Lily",spell:"Bloom Ward"},{id:"light",teacher:"Oliver",spell:"Radiant Star"},{id:"ice",teacher:"Theo",spell:"Frost Crystal"},{id:"shadow",teacher:"Morgana",spell:"Moon Shadow"}].filter(e=>e.teacher===activeNPC.name).map(e=>{const key="anime-element:"+e.id;const learned=(progress.friendshipMemories??[]).includes(key);return <div key={e.id} className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Elemental magic — {e.id}</p><button className={optionClass} disabled={learned} onClick={()=>{setProgress(p=>!(p.friendshipMemories??[]).includes("anime-training")||(p.friendshipMemories??[]).includes(key)?p:{...p,coins:p.coins+25,friendshipMemories:[...(p.friendshipMemories??[]),key]});setMessage("You learned "+e.spell+"!");}}>{learned?e.spell+" — Learned":"Learn "+e.spell+" (+25 BC)"}</button><p>Elements mastered: {(progress.friendshipMemories??[]).filter(k=>k.startsWith("anime-element:")).length}/6</p></div>;})}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && (progress.friendshipMemories??[]).includes("anime-training") && <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Magic Spellbook</p><p>Mana: {progress.magicMana??100}/{magicRank(progress.friendshipMemories).mana}</p><progress max={magicRank(progress.friendshipMemories).mana} value={progress.magicMana??100}/><p>Active element: {progress.magicElement??"None"}</p>{["fire","water","nature","light","ice","shadow"].map(element=><button key={element} className={optionClass} disabled={!(progress.friendshipMemories??[]).includes("anime-element:"+element)} onClick={()=>setProgress(p=>!(p.friendshipMemories??[]).includes("anime-element:"+element)?p:{...p,magicElement:element})}>{element}{progress.magicElement===element?" — Equipped":(progress.friendshipMemories??[]).includes("anime-element:"+element)?" — Equip":" — Locked"}</button>)}<button className={optionClass} disabled={!progress.magicElement||!(progress.friendshipMemories??[]).includes("anime-element:"+progress.magicElement)||(progress.magicMana??100)<10} onClick={()=>{setProgress(p=>!p.magicElement||!(p.friendshipMemories??[]).includes("anime-element:"+p.magicElement)||(p.magicMana??100)<10?p:{...p,magicMana:(p.magicMana??100)-10});setMessage("You practice your elemental spell.");}}>Practice active spell (10 mana)</button><button className={optionClass} disabled={(progress.magicMana??100)>=magicRank(progress.friendshipMemories).mana} onClick={()=>setProgress(p=>({...p,magicMana:magicRank(p.friendshipMemories).mana}))}>Meditate with Hazel — restore mana</button></div>}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && (progress.friendshipMemories??[]).includes("anime-training") && (()=>{const battle=progress.magicBattle?.guardian?undefined:progress.magicBattle;const won=(progress.friendshipMemories??[]).includes("anime-training-victory");return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Magic Duel — Frost Familiar</p>{!battle||battle.hp<=0||battle.enemy<=0?<button className={optionClass} onClick={()=>setProgress(p=>({...p,magicBattle:{hp:100,enemy:80}}))} disabled={!!progress.magicBattle?.guardian&&progress.magicBattle.hp>0&&progress.magicBattle.enemy>0}>Start training duel</button>:<><p>Your HP: {battle.hp}/100 · Familiar HP: {battle.enemy}/80</p><p>Mana: {progress.magicMana??100}/{magicRank(progress.friendshipMemories).mana}</p><button className={optionClass} disabled={!progress.magicElement||!(progress.friendshipMemories??[]).includes("anime-element:"+progress.magicElement)||(progress.magicMana??100)<10} onClick={()=>setProgress(p=>{const b=p.magicBattle;if(!b||b.hp<=0||b.enemy<=0||!p.magicElement||!(p.friendshipMemories??[]).includes("anime-element:"+p.magicElement)||(p.magicMana??100)<10)return p;const enemy=Math.max(0,b.enemy-(p.magicElement==="fire"?35:p.magicElement==="ice"?10:20)-magicRank(p.friendshipMemories).bonus-(p.magicTransformation==="eclipse-sovereign"&&(p.friendshipMemories??[]).includes("eclipse-victory")?10:p.magicTransformation==="astral-knight"&&(p.friendshipMemories??[]).includes("astral-blessing")?5:0)-(p.magicCompanion===p.magicElement&&(p.friendshipMemories??[]).includes("guardian-victory:"+p.magicCompanion)?(new Set((p.friendshipMemories??[]).filter(k=>k.startsWith("guardian-victory:"))).size>=6?10:5):0));const reward=enemy===0&&!(p.friendshipMemories??[]).includes("anime-training-victory");return {...p,magicMana:(p.magicMana??100)-10,magicBattle:{enemy,hp:enemy===0?b.hp:Math.max(0,b.hp-15)},coins:p.coins+(reward?75:0),friendshipMemories:reward?[...(p.friendshipMemories??[]),"anime-training-victory"]:p.friendshipMemories};})}>Cast elemental attack (10 MP)</button><button className={optionClass} onClick={()=>setProgress(p=>!p.magicBattle||p.magicBattle.hp<=0||p.magicBattle.enemy<=0?p:{...p,magicBattle:{...p.magicBattle,hp:Math.max(0,p.magicBattle.hp-5)},magicMana:Math.min(magicRank(p.friendshipMemories).mana,(p.magicMana??100)+10)})}>Guard and recover 10 MP</button></>}{battle&&battle.enemy===0&&<p>Victory! {won?"First victory reward collected.":""}</p>}{battle&&battle.hp===0&&<p>Training ended. Try again!</p>}</div>;})()}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && (progress.friendshipMemories??[]).includes("anime-training-victory") && (()=>{const guardians=[{id:"fire",name:"Ember Guardian",hp:90,attack:16,weak:"water"},{id:"water",name:"Tidal Guardian",hp:95,attack:15,weak:"ice"},{id:"nature",name:"Bloom Guardian",hp:100,attack:14,weak:"fire"},{id:"light",name:"Radiant Guardian",hp:105,attack:17,weak:"shadow"},{id:"ice",name:"Crystal Guardian",hp:90,attack:16,weak:"fire"},{id:"shadow",name:"Moon Guardian",hp:110,attack:18,weak:"light"}];const b=progress.magicBattle;const g=guardians.find(g=>g.id===b?.guardian);const active=!!g&&!!b&&b.hp>0&&b.enemy>0;const trainingActive=!!b&&!b.guardian&&b.hp>0&&b.enemy>0;return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Elemental Guardians</p>{!active?guardians.map(g=><button key={g.id} className={optionClass} disabled={trainingActive} onClick={()=>setProgress(p=>p.magicBattle&&p.magicBattle.hp>0&&p.magicBattle.enemy>0?p:{...p,magicBattle:{guardian:g.id,hp:100,enemy:g.hp}})}>{g.name}{(progress.friendshipMemories??[]).includes("guardian-victory:"+g.id)?" — Defeated":""}</button>):g&&b&&<><p>{g.name}: {b.enemy}/{g.hp} HP · Your HP: {b.hp}/100</p><p>Mana: {progress.magicMana??100}/{magicRank(progress.friendshipMemories).mana}</p><button className={optionClass} disabled={!progress.magicElement||!(progress.friendshipMemories??[]).includes("anime-element:"+progress.magicElement)||(progress.magicMana??100)<10} onClick={()=>setProgress(p=>{const q=p.magicBattle;if(!q||q.guardian!==g.id||q.hp<=0||q.enemy<=0||!p.magicElement||!(p.friendshipMemories??[]).includes("anime-element:"+p.magicElement)||(p.magicMana??100)<10)return p;const enemy=Math.max(0,q.enemy-(p.magicElement===g.weak?35:p.magicElement===g.id?10:20)-magicRank(p.friendshipMemories).bonus-(p.magicTransformation==="eclipse-sovereign"&&(p.friendshipMemories??[]).includes("eclipse-victory")?10:p.magicTransformation==="astral-knight"&&(p.friendshipMemories??[]).includes("astral-blessing")?5:0)-(p.magicCompanion===p.magicElement&&(p.friendshipMemories??[]).includes("guardian-victory:"+p.magicCompanion)?(new Set((p.friendshipMemories??[]).filter(k=>k.startsWith("guardian-victory:"))).size>=6?10:5):0));const key="guardian-victory:"+g.id;const reward=enemy===0&&!(p.friendshipMemories??[]).includes(key);return {...p,magicMana:(p.magicMana??100)-10,magicBattle:{...q,enemy,hp:enemy===0?q.hp:Math.max(0,q.hp-g.attack)},coins:p.coins+(reward?100:0),friendshipMemories:reward?[...(p.friendshipMemories??[]),key]:p.friendshipMemories};})}>Cast elemental attack (10 MP)</button><button className={optionClass} onClick={()=>setProgress(p=>!p.magicBattle||p.magicBattle.guardian!==g.id||p.magicBattle.hp<=0||p.magicBattle.enemy<=0?p:{...p,magicBattle:{...p.magicBattle,hp:Math.max(0,p.magicBattle.hp-5)},magicMana:Math.min(magicRank(p.friendshipMemories).mana,(p.magicMana??100)+10)})}>Guard (+10 MP)</button></>}<p>Guardians defeated: {(progress.friendshipMemories??[]).filter(k=>k.startsWith("guardian-victory:")).length}/6</p></div>;})()}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && (progress.friendshipMemories??[]).includes("anime-training") && (()=>{const rank=magicRank(progress.friendshipMemories);return <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Magic Evolution — Level {rank.level}</p><p>{rank.title} · {rank.xp}/800 XP</p><p>Maximum mana: {rank.mana} · Attack bonus: +{rank.bonus}</p></div>;})()}
                  {!activeNPC.guest && activeNPC.name==="Hazel" && (progress.friendshipMemories??[]).includes("anime-training-victory") && <div className="grid gap-2 rounded-xl border border-[#d9a4b9] p-3"><p className="font-bold">Magical Companions</p>{["fire","water","nature","light","ice","shadow"].map((id,index)=>{const name=["Ember Fox","Bubble Otter","Clover Bunny","Star Owl","Frost Cub","Moon Cat"][index];const unlocked=(progress.friendshipMemories??[]).includes("guardian-victory:"+id);const wins=new Set((progress.friendshipMemories??[]).filter(k=>k.startsWith("guardian-victory:"))).size;return <button key={id} className={optionClass} disabled={!unlocked} onClick={()=>setProgress(p=>!(p.friendshipMemories??[]).includes("guardian-victory:"+id)?p:{...p,magicCompanion:id})}>{name} — {!unlocked?"Locked":progress.magicCompanion===id?"Equipped · "+(wins>=6?"Evolved":wins>=3?"Growing":"Young"):"Equip"}</button>})}<p>Companion resonance: +5 damage when your active element matches your companion (+10 after all six guardian victories).</p><button className={optionClass} disabled={!progress.magicCompanion} onClick={()=>setProgress(p=>({...p,magicCompanion:undefined}))}>Unequip companion</button></div>}
                  {night && activeNPC.guest && (progress.relationships?.[relationshipKey(activeNPC)]??0)>=40 && (()=>{const friend=relationshipKey(activeNPC);const key="moonlit:"+friend;const lines:Record<string,string>={Happy:"Let's count the stars and make a wish together!",Shy:"I feel more comfortable talking under the stars.",Funny:"Even the moon looks like a birthday cake tonight.",Quiet:"I'm glad we can share this peaceful moment.",Adventurous:"Imagine all the places beyond those stars!",Mysterious:"The night holds stories that daylight never hears."};const done=(progress.friendshipMemories??[]).includes(key);return <button className={optionClass} disabled={done} onClick={()=>{setProgress(p=>(p.friendshipMemories??[]).includes(key)||(p.relationships?.[friend]??0)<40?p:{...p,friendshipMemories:[...(p.friendshipMemories??[]),key],relationships:{...p.relationships,[friend]:Math.min(100,(p.relationships?.[friend]??0)+10)},coins:p.coins+15});setMessage((lines[activeNPC.personality??"Happy"]??lines.Happy)+" (+15 BC, up to +10 friendship)");}}>{done?"Moonlit conversation remembered":"Share a moonlit conversation"}</button>;})()}
                  {activeNPC.guest && (progress.relationships?.[relationshipKey(activeNPC)]??0)>=80 && (() => {
                    const key="celebration:"+relationshipKey(activeNPC);
                    const moments:Record<string,[string,string]>={Happy:["Make a birthday wish","Let's wish for another year full of happy memories!"],Shy:["Share a quiet celebration","This little celebration means more to me than you know."],Funny:["Tell a birthday joke","The best birthday cake is the one nobody makes me share!"],Quiet:["Enjoy a peaceful moment","Even a quiet moment can become a beautiful memory."],Adventurous:["Promise a new adventure","Next time, let's discover somewhere neither of us has been."],Mysterious:["Share a secret wish","Some wishes are best kept between friends and the stars."]};
                    const [title,line]=moments[activeNPC.personality??"Happy"]??moments.Happy;
                    const done=(progress.friendshipMemories??[]).includes(key);
                    return <button className={optionClass} disabled={done} onClick={()=>{setProgress(p=>(p.friendshipMemories??[]).includes(key)||(p.relationships?.[relationshipKey(activeNPC)]??0)<80?p:{...p,coins:p.coins+50,friendshipMemories:[...(p.friendshipMemories??[]),key]});setMessage(line+" (+50 BC)");}}>{done?"Special celebration remembered":title}</button>;
                  })()}
                  {activeNPC.guest && (() => {
                    const key = "guest-quest:"+relationshipKey(activeNPC);
                    const personality=activeNPC.personality ?? "Happy";
                    const tasks:Record<string,[string,string]>={Happy:["A birthday surprise","Wrapped Gift"],Shy:["A little kindness","Flower Bouquet"],Funny:["The mystery present","Wrapped Gift"],Quiet:["Flowers for a peaceful day","Flower Bouquet"],Adventurous:["An explorer's surprise","Wrapped Gift"],Mysterious:["A secret package","Wrapped Gift"]};
                    const [title,item]=tasks[personality]??tasks.Happy;
                    const stories:Record<string,string>={Happy:"I want to make someone smile with a surprise.",Shy:"Flowers help me say what words cannot.",Funny:"I have a joke planned, but I need a mystery present first.",Quiet:"A bouquet would make this peaceful day even better.",Adventurous:"Every adventure deserves a little surprise.",Mysterious:"I have a secret to share when the package arrives."};
                    const reward=item==="Wrapped Gift"?85:65;
                    const status=progress.personalQuests?.[key];
                    return <div className="grid gap-2 rounded border border-[#d9ad83]/40 p-3">
                      <p className="font-bold">{title}</p><p className="text-xs">{stories[personality]??stories.Happy}</p><p className="text-xs">Reward: {reward} BC · +25 friendship</p>
                      <button className={optionClass} disabled={status==="complete" || (status==="started"&&!inventory.includes(item))} onClick={()=>{
                        if(!status){setProgress(p=>({...p,personalQuests:{...p.personalQuests,[key]:"started"}}));setMessage("Could you bring me a "+item+"? You can find it at the Birthday Market.");}
                        else if(status==="started"){setProgress(p=>{const index=p.inventory.indexOf(item);if(index<0||p.personalQuests?.[key]!=="started")return p;const friend=relationshipKey(activeNPC);return {...p,coins:p.coins+reward,inventory:p.inventory.filter((_,i)=>i!==index),personalQuests:{...p.personalQuests,[key]:"complete"},relationships:{...p.relationships,[friend]:Math.min(100,(p.relationships?.[friend]??0)+25)}};});setMessage("Thank you! You made my day. (+"+reward+" BC, +25 friendship)");}
                      }}>{status==="complete"?"Quest completed":status==="started"?"Deliver "+item:"Accept personal quest"}</button>
                    </div>;
                  })()}
                  {activeNPC.guest && <button className={optionClass} onClick={()=>setMessage(["Happy","Shy","Quiet"].includes(activeNPC.personality ?? "Happy")?"I really love receiving flowers.":"I love the excitement of opening a wrapped surprise!")}>Ask about favorite gifts</button>}
                  {["Wrapped Gift","Flower Bouquet"].filter(item=>inventory.includes(item)).map(item=><button key={item} className={optionClass} disabled={(progress.relationships?.[relationshipKey(activeNPC)]??0)>=100} onClick={()=>giveSocialGift(activeNPC,item)}>Give {item}</button>)}
                </div>}
                <div className="grid gap-2">
                  {regionalDialogue[activeNPC.name] && !activeNPC.guest && <div className="grid gap-2"><p>{(activeNPC.name==="Marina"?progress.beachWish:activeNPC.name==="Atlas"?progress.mountainVow:activeNPC.name==="Faye"?progress.mushroomChoice:activeNPC.name==="Echo"?progress.forgottenChoice:(progress.farmSold??0)>0)?regionalDialogue[activeNPC.name][1]:regionalDialogue[activeNPC.name][0]}</p><button className={optionClass} onClick={()=>setMessage("I hope your next adventure brings you joy.")}>Ask about your next adventure</button></div>}
                  {activeNPC.name === "Theo" && !activeNPC.guest && progress.lantern === "found" && (
                    <button className={optionClass} onClick={lightLantern}>Ask Theo to light the lantern</button>
                  )}
                  {activeTasks.map(({ story, endingId, task }) => (
                    <button key={story.host} className={optionClass} disabled={endingId === "little-lanterns" && progress.lantern !== "lit"} onClick={() => prepareStoryEnding(story, endingId, task[2])}>
                      {endingId === "little-lanterns" && progress.lantern !== "lit" ? "Find the lantern at the Lake Dock and light it with Theo" : task[1]}
                    </button>
                  ))}
                  {townStory && (storyOpen ? (
                    <section className="grid gap-2 rounded bg-[#40354c] p-3">
                      <h3 className="font-bold">{townStory.title}</h3>
                      <p>{townStory.opening}</p>
                      {currentDecision && preparedEnding && (
                        <p role="status">{currentDecision.prepared ? "Everything is ready." : `Speak to ${storyTasks[preparedEnding.id][0]} to prepare this choice.`}</p>
                      )}
                      {currentDecision?.prepared && preparedEnding && (
                        <button className={optionClass} onClick={() => finishTownStory(townStory, preparedEnding)}>
                          Continue with your plan
                        </button>
                      )}
                      {townStory.endings.filter((ending) => ending.id !== currentDecision?.endingId).map((ending) => (
                        <button key={ending.id} className={optionClass} onClick={() => chooseStoryPath(townStory, ending.id)}>
                          {ending.choice}
                        </button>
                      ))}
                    </section>
                  ) : (
                    <button className={optionClass} onClick={() => setStoryOpen(true)}>{townStory.title}</button>
                  ))}

                  {!activeNPC.guest && witches.includes(activeNPC.name) && (
                    <>

                      <h3 className="text-xl font-bold">
                        The Enchanted Cauldron
                      </h3>

                      {!shopUnlocked ? (
                        <p className="rounded bg-[#40354c] p-3">
                          Our shop is closed to strangers.
                          Perhaps Oliver can help you.
                        </p>
                      ) : (
                        potions
                          .filter(
                            (p) => p.seller === activeNPC.name &&
                              (p.name === "Animal Potion" || p.name === "Reversal Potion" || inventory.includes(p.name))
                          )
                          .map((potion) => {
                            const locked =
                              potion.secret && !secretUnlocked;

                            const owned =
                              inventory.includes(potion.name);

                            return (
                              <div
                                key={potion.name}
                                className="flex items-center gap-3 rounded-lg border border-[#78627e] bg-[#40354c] p-3"
                              >

                                {!locked && (
                                  <img
                                    src={`/assets/items/${potion.image}.png`}
                                    alt={potion.name}
                                    className="h-14 w-14 object-contain"
                                  />
                                )}

                                <div className="flex-1">

                                  <p className="font-bold">
                                    {locked
                                      ? "🔒 Secret Item"
                                      : potion.name}
                                  </p>

                                  {!locked && (
                                    <>
                                      <p className="text-xs">
                                        {potion.description}
                                      </p>

                                      <p>
                                        {potion.price} BC
                                      </p>
                                    </>
                                  )}

                                </div>

                                <button
                                  className={buttonClass}
                                  disabled={
                                    locked ||
                                    owned ||
                                    coins < potion.price
                                  }
                                  onClick={() =>
                                    buyPotion(potion)
                                  }
                                >
                                  {locked
                                    ? "Locked"
                                    : owned
                                    ? "Owned"
                                    : "Buy"}
                                </button>

                              </div>
                            );
                          })
                      )}

                    </>
                  )}

                  {!activeNPC.guest && activeNPC.name === "Lily" && (
                    <>
                      <button
                        className={optionClass}
                        onClick={receiveGift}
                      >
                        I'm preparing my birthday!
                      </button>

                      <button
                        className={optionClass}
                        onClick={() => setMessage(
                          "I love flowers! Let's decorate your birthday party together."
                        )}
                      >
                        What do you like?
                      </button>
                    </>
                  )}

                  {!activeNPC.guest && activeNPC.name === "Luna" && (
                    <>
                      <button
                        className={optionClass}
                        onClick={receiveLetter}
                      >
                        Have you found anything unusual?
                      </button>

                      <button
                        className={optionClass}
                        onClick={() => setMessage(
                          "The stars are especially beautiful tonight."
                        )}
                      >
                        How are you?
                      </button>
                    </>
                  )}

                  {!activeNPC.guest && activeNPC.name === "Oliver" && (
                    <>
                      <button
                        className={optionClass}
                        onClick={() => setMessage(
                          "This town is full of secrets. Try talking to Luna."
                        )}
                      >
                        Have you heard any rumors?
                      </button>

                      <button
                        className={optionClass}
                        disabled={
                          !inventory.includes("Mysterious Letter")
                        }
                        onClick={unlockShop}
                      >
                        Ask about the mysterious letter
                      </button>
                    </>
                  )}

                  {!activeNPC.guest && activeNPC.name === "Theo" && (
                    <>
                      <button
                        className={optionClass}
                        onClick={() => setMessage(
                          "There are hidden treasures everywhere!"
                        )}
                      >
                        Tell me about your adventures.
                      </button>

                      <button
                        className={optionClass}
                        onClick={() => setMessage(
                          "The witches can transform people into animals!"
                        )}
                      >
                        Do you know any secrets?
                      </button>

                      <button
                        className={optionClass}
                        disabled={!shopUnlocked}
                        onClick={unlockSecrets}
                      >
                        Ask about forbidden magic
                      </button>
                    </>
                  )}

                  {!activeNPC.guest && activeNPC.name === "Salem" && (
                    <button
                      className={optionClass}
                      onClick={enterAnimalKingdom}
                    >
                      {form === "cat"
                        ? "Take me to the Animal Kingdom"
                        : "Ask about the Animal Kingdom"}
                    </button>
                  )}

                  {world==="animal"&&activeNPC.name==="King Leon"&&<div className="grid gap-2 rounded-xl border border-[#e5bd83] bg-[#49354b] p-3"><p className="font-bold">Royal Festival</p><p>{progress.animalRoyalFestival?"Your kindness will always be remembered in our kingdom.":"Bring our five friends together and recover the royal treasures. Then we shall celebrate your kindness!"}</p><button className={optionClass} disabled={progress.animalRoyalFestival||!progress.animalRoyalChest||!kingdomQuestSpots.every(t=>friends.includes(t.owner))} onClick={()=>{setProgress(p=>p.animalRoyalFestival||!p.animalRoyalChest||!kingdomQuestSpots.every(t=>p.friends.includes(t.owner))?p:{...p,animalRoyalFestival:true,animalRoyalFestivalMemory:true,coins:p.coins+75});setMessage("King Leon: Today we celebrate you, our royal friend!");tone(880,.2,.08,"triangle");setKingdomNotice("Royal Festival · +75 BC");}}>{progress.animalRoyalFestival?"Celebrated":"Begin royal ceremony (+75 BC)"}</button></div>}
                  {world==="animal"&&progress.animalRoyalFestival&&kingdomFavors[activeNPC.name]&&<p className="rounded-lg border border-[#e5bd83] p-2">{({Mina:"I baked a little cake for our royal friend!",Bruno:"The whole forest is celebrating your kindness.",Pipo:"Look at all those colorful flags!",Nora:"May the stars remember this joyful day.",Milo:"Three cheers for our wonderful friend!"} as Record<string,string>)[activeNPC.name]}</p>}
                  {world === "animal" && kingdomFavors[activeNPC.name] && (() => {
                    const name = activeNPC.name;
                    const favor = kingdomFavors[name];
                    const spot = kingdomQuestSpots.find(s => s.owner === name);
                    if (friends.includes(name)) return <button className={optionClass} onClick={() => befriendAnimal(name)}>Talk to my friend</button>;
                    if (!(progress.kingdomFavorStarted ?? []).includes(name)) return <button className={optionClass} onClick={() => {setProgress(p => ({...p, kingdomFavorStarted: Array.from(new Set([...(p.kingdomFavorStarted ?? []),name])), mission: "Find " + (spot?.name ?? "the quest item")}));setMessage("Find " + (spot?.name ?? "the quest item") + " and return to me.");}}>Accept quest: {favor.title}</button>;
                    if (!(progress.kingdomFavorCollected ?? []).includes(name)) return <p>Explore the kingdom and find {spot?.name}. Then return here.</p>;
                    return <div className="grid gap-2 rounded-xl border p-3"><p className="font-bold">{favor.title}</p><p>Item delivered: {spot?.name}</p><p>{favor.prompt}</p>{favor.choices.map((choice,index) => <button key={choice} className={optionClass} onClick={() => {if(index !== favor.answer){setMessage("Think about what would help our friends. Try again!");return;}befriendAnimal(name);tone(1046,.28,.07,"triangle");setKingdomNotice(friends.length===4?"All five friendships completed! Speak to King Leon.":"Friendship unlocked: "+name+" · +50 BC");setMessage(favor.success+" We are friends now! You earned 50 Birthday Coins.");}}>{choice}</button>)}</div>;
                  })()}

                  {!activeNPC.guest && activeNPC.name === "King Leon" && (
                    <>

                      <p className="font-bold">
                        Choose your destiny...
                      </p>

                      <button
                        className={optionClass}
                        onClick={() =>
                          finishStory("a-human-again")
                        }
                        disabled={!canReturnHuman}
                      >
                        {canReturnHuman ? "I want to become human again." : "Speak to Nora about returning home"}
                      </button>

                      <button
                        className={optionClass}
                        onClick={() =>
                          finishStory("my-little-animal-life")
                        }
                        disabled={!canStayAnimal}
                      >
                        {canStayAnimal ? "I want to stay with my animal friends." : "Help Mina with the picnic to stay"}
                      </button>

                      <button
                        className={optionClass}
                        disabled={!kingdomQuestSpots.every(t=>friends.includes(t.owner))}
                        onClick={() =>
                          finishStory("king-of-the-animals")
                        }
                      >
                        {!kingdomQuestSpots.every(t=>friends.includes(t.owner))
                          ? `🔒 Become ruler (${kingdomQuestSpots.filter(t=>friends.includes(t.owner)).length}/5 friends)`
                          : "I want to become ruler of the animals."}
                      </button>

                    </>
                  )}

                  <button
                    className={buttonClass}
                    onClick={closeDialogue}
                  >
                    Goodbye
                  </button>

                </div>

              </div>

            </div>
          )}

          {activeEnding && (
            <div className="absolute inset-0 z-50 flex items-center justify-center overflow-y-auto rounded-xl bg-[#211c30]/95 p-4">

              <div className="max-h-full w-full max-w-lg overflow-y-auto rounded-xl border-2 border-[#d9ad83] bg-[#29283d] p-4 text-center">

                <div aria-hidden="true" className="pointer-events-none relative mx-auto mb-2 h-8 w-48 overflow-hidden">{Array.from({length:12},(_,i)=><span key={i} className="absolute h-2 w-2 motion-safe:animate-bounce" style={{left:`${i*8}%`,top:`${(i*13)%24}px`,background:["#f3ca83","#e9a6b6","#a6c9ad","#b8a8dc"][i%4],animationDelay:`${i*75}ms`}}/>)}</div>
                <p className="mb-3 font-bold">
                  ✦ ENDING UNLOCKED ✦
                </p>

                {!("choice" in activeEnding) && <img
                  src={`/assets/endings/${activeEnding.id}.png`}
                  alt={activeEnding.name}
                  className="mx-auto max-h-52 w-full rounded-lg object-contain"
                />}

                <h2 className="mt-4 text-2xl font-bold">
                  {activeEnding.name}
                </h2>

                <p className="my-4">
                  {activeEnding.description}
                </p>

                <button
                  className={buttonClass}
                  onClick={closeEnding}
                >
                  Continue exploring
                </button>

              </div>

            </div>
          )}

        </div>

        <div className="absolute inset-x-3 bottom-3 z-[25] flex flex-wrap items-end justify-between gap-2 text-xs sm:inset-x-5 sm:bottom-5 sm:text-sm">
          <div className="flex flex-wrap gap-1.5">

          <Link href="/" className={buttonClass}>
            Back to main menu
          </Link>

          {world === "animal" && (
            <button
              className={buttonClass}
              onClick={returnToTown}
            >
              Return to town
            </button>
          )}

          <button
            className={optionClass}
            onClick={restartAdventure}
          >
            New adventure
          </button>



          </div>
          <div className="rounded-lg bg-[#21192e]/90 px-3 py-2 text-right text-[#e0c5cc]">
            <p>{mission}</p><details className="mt-2 text-left"><summary className="cursor-pointer">Quest journal · {Object.values(progress.personalQuests??{}).filter(status=>status!=="complete").length} active</summary><div className="max-h-48 overflow-y-auto text-xs">{Object.entries(progress.personalQuests??{}).length===0&&<p>Talk to guests to discover personal quests.</p>}{Object.entries(progress.personalQuests??{}).map(([key,status])=><div key={key} className="border-t border-white/10 py-1"><p>{personalQuests[key]?.title??key.replace(/^guest-quest:/,"Guest: ")}</p><p>{status==="complete"?"Completed":status==="found"?"Return to your friend":"In progress"}</p>{status!=="complete"&&personalQuests[key]&&<p>Destination: {status==="found"?key:personalQuests[key].place} · {personalQuests[key].reward} BC</p>}{status==="started"&&personalQuests[key]&&<p>{explorationHints[key]??"Explore the indicated location."}</p>}</div>)}</div><div className="mt-2 border-t border-white/20 pt-2 text-xs"><p className="font-bold">Forest treasure hunt · {forestTreasures.filter(t=>(progress.forestTreasures??[]).includes(t.name)).length}/{forestTreasures.length}</p>{forestTreasures.map(t=><p key={t.name}>{(progress.forestTreasures??[]).includes(t.name)?"✓ "+t.name:t.clue+" (+"+t.reward+" BC)"}</p>)}<p>{progress.forestChestOpened?"Treasure chest opened":forestTreasures.every(t=>(progress.forestTreasures??[]).includes(t.name))?"Return to Lantern Hollow for your chest (+100 BC).":"Collect all relics to unlock the chest."}</p></div><div className="mt-2 border-t border-white/20 pt-2 text-xs"><p className="font-bold">Moonlit Mystery</p><p>{!progress.lantern?"1. Investigate the Lake Dock.":progress.lantern==="found"?"2. Ask Theo about the lantern.":!night?"3. Wait until nightfall.":"4. Follow the lantern to Lantern Hollow."}</p><p>{night?"Nighttime":"Daytime"} · {progress.lantern==="lit"?"Lantern lit":progress.lantern==="found"?"Lantern found":"Lantern undiscovered"}</p></div><p className="mt-2 text-xs">Moonlit memories: {(progress.moonlitMemories??[]).length}/3 · Explore after dark.</p></details>
            <p className="text-[10px]">

          {saveError
            ? "Local save unavailable"
            : loaded
            ? "Automatic local save enabled"
            : "Loading adventure..."}

            </p>
          </div>
        </div>

      </div>

    </main>
  );
}
