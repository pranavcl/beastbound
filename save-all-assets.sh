#!/usr/bin/env bash
set -euo pipefail

mkdir -p assets

fetch() {
  local url="$1"
  local out="$2"
  echo "-> $out"
  curl -fL --retry 3 --connect-timeout 15 "$url" -o "assets/$out"
}

# ================ IMAGES ================
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_forward.png?1743844513814" "Kenny_stand_forward.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_backward.png?1743844502575" "Kenny_stand_backward.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_right.png?1743844523089" "Kenny_stand_right.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_left.png?1743844518440" "Kenny_stand_left.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_forward.gif?1743847448200" "Kenny_walking_forward.gif"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_left.gif?1743847458033" "Kenny_walking_left.gif"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_right.gif?1743847463340" "Kenny_walking_right.gif"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_backward.gif?1743847437329" "Kenny_walking_backward.gif"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/goofy_monkey.gif?1743849538046" "goofy_monkey.gif"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/basic_tileset.png?v=1744007138775" "basic_tileset.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset1.png?v=1744055725350" "Tileset1.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset2.png?v=1744055733709" "Tileset2.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset3.png?v=1744055739783" "Tileset3.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset4.png?v=1744055747586" "Tileset4.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset5.png?v=1744055754827" "Tileset5.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/tileset6.png?v=1744055761217" "tileset6.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/heart.png?v=1744050629874" "heart.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/armor.png?v=1744050838731" "armor.png"
# stamina%20(2).png -> stamina_2.png (per option A)
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/stamina%20(2).png?v=1744052712136" "stamina_2.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/exp.png?v=1744052992524" "exp.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Craft_workshop.png?v=1744054391156" "Craft_workshop.png"

# bunch%20of%20rockX.png -> bunch_of_rockX.png
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/bunch%20of%20rock1.png?v=1744054803120" "bunch_of_rock1.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/bunch%20of%20rock2.png?v=1744054810094" "bunch_of_rock2.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/bunch%20of%20rock3.png?v=1744054817088" "bunch_of_rock3.png"

# maps keep same filenames
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/00.png?v=1744059476759" "00.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/01.png?v=1744059491538" "01.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/10.png?v=1744059501470" "10.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/11.png?v=1744059511489" "11.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Timber.png?v=1744062077580" "Timber.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Leaf.png?v=1744062086291" "Leaf.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Leather.png?v=1744062094723" "Leather.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/rope.png?v=1744062580516" "rope.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Spring.png?v=1744062101140" "Spring.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/metal_scraps.png?v=1744062107999" "metal_scraps.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throwingrock.png?v=1744062684109" "throwingrock.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throwingrock2.png?v=1744062693432" "throwingrock2.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throwingrock3.png?v=1744062704747" "throwingrock3.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/berry.png?v=1744063300874" "berry.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/camel_right.png?v=1744064594405" "camel_right.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/camel_left.png?v=1744064602054" "camel_left.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/jaguar_right.png?v=1744064940820" "jaguar_right.png"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/jaguar_left.png?v=1744064931914" "jaguar_left.png"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Polarbear_right.gif?v=1744065209055" "Polarbear_right.gif"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Polarbear_left.gif?v=1744065229511" "Polarbear_left.gif"

# note: 'Scorpian' spelling preserved
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Scorpian_right.gif?v=1744065277090" "Scorpian_right.gif"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Scorpian_left.gif?v=1744065281453" "Scorpian_left.gif"

# ================ SOUNDS ================
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/ui_switching_options.mp3?v=1744067811849" "ui_switching_options.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/crafting_sound.mp3?v=1744965542753" "crafting_sound.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/picking_rocks.mp3?v=1744965696795" "picking_rocks.mp3"
# "Item%20Pick%20up.mp3" -> "Item_Pick_up.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Item%20Pick%20up.mp3?v=1744965735684" "Item_Pick_up.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throw_stone.wav?v=1744965866405" "throw_stone.wav"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/getting_hit.wav?v=1744965938631" "getting_hit.wav"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/hitting_animal.mp3?v=1744966006286" "hitting_animal.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/killing_animal.mp3?v=1744966031169" "killing_animal.mp3"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/walking_grass.mp3?v=1744966711383" "walking_grass.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/sand-walk-106366.mp3?v=1744966746577" "sand-walk-106366.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/walking_on_snow.mp3?v=1744966773707" "walking_on_snow.mp3"
fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/walking_underworld.mp3?v=1744966795382" "walking_underworld.mp3"

fetch "https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/s1.wav?v=1744966171225" "s1.wav"

echo "All assets fetched into ./assets/"

