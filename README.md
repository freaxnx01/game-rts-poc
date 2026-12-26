# game-rts-poc

Graphics proof of concept for a browser strategy game: isometric camera, two medieval
villages, animated units, box selection and right-click movement. Playable so far: citizens gather
food, wood, gold and stone and put up buildings, which train new units. Units walk around obstacles and fight. A computer opponent plays the other side.

**Play:** https://rts-poc.freax.games/

- Drag or click to select, double-click for all of a kind, right-click to walk
- Ctrl + number saves a group, the number selects it, twice jumps there
- H town centre, Tab / F2 idle citizens, comma / F3 idle soldiers, plus / minus game speed
- The button at the top left sets the opponent to normal, easy or off (then you command both sides)
- The town centre researches the age of gunpowder (600 food, 600 gold, needs a barracks): new
  buildings, arquebusiers, cavaliers and cannons; the computer gets there too
- To gather, select citizens and right-click a tree, gold, stone, berries, a deer or a field
- To attack, select soldiers and right-click an enemy or one of his buildings
- Shift + right-click sets way points; A and a click, or Ctrl + right-click, attacks everyone on the way;
  T stands ground, J is aggressive again
- Fog of war: clouds hide what nobody has seen; I (or the button) lets a unit explore on its own
- Walls: select citizens, choose the wall and drag it across the map; gates and towers also fit into a wall later; Delete tears them down
- Repair: select citizens and right-click a damaged building
- Hills: from above units and towers see and shoot further and do more damage
- The workshop builds rams, catapults and more; right click a wall with a siege tower and your soldiers can cross it
- Fire: draw a fire trench and light it with archers (right click); build a burning ball on a hill, select it and right click to roll it down
- Practice ground: menu (Escape) or `?mode=practice`, every unit and building of both sides for nothing
- Winter landscape: menu (Esc), new game, or `?season=winter`
- Sides: England, France or the Swiss, for you and the opponent: menu (Esc), new game, or `?own=swiss&rival=france`
- Heroes: train Henry V, Joan of Arc or Winkelried in the town centre; V selects the hero, X uses the special action
- Lakes with fish: citizens build a dock on the shore, it trains fishing boats, a right click on a shoal sends them out
- Three maps (menu, new game, or `?map=`): `lakes`, `strait`, which only ships can cross (transports carry troops, warships shell the shore), and `pass`, mountains with three passes that can be walled off
- Soldiers on foot can man a tower: select them and right click it; archers shoot from inside
- Mountains block sight and arrows; catapults throw over them
- A Christmas tree in every village from the first of December to the sixth of January (`?xmas=on` at any time)
- Archers and gunners climb your walls: select them and right click the wall
- Creative mode (menu, or `?mode=creative`): one village, no enemy, everything for free; paint woods, put up fences, flowers and snowmen
- Cows, sheep, hens, a dog and a cat live in every village; in the creative mode you can add more
- Favourites: drag buildings into the small bar (or right click them); one click, or B and the number, and the nearest citizens build
- Archers also stand on gates, and the computer player guards its own
- Gunpowder: kegs and petards, light the fuse and run; kegs set each other off, and rubble flies, bounces and rolls
- Viking age (menu, "Neue Partie"): Vikings against Anglo-Saxons, 793 to 1066, with longships, berserkers, housecarls, halls and palisades
- Habsburg against the Swiss: Duke Leopold lets his knights dismount, as at Sempach in 1386
- Round pictures of both leaders at the top right; a click shows what is known about their side
- The Picts against the vikings: round houses, carved stones, and King Eóganán, who lays his men in ambush
- F shows the tree of progress: sharper blades, mail, better axes, masonry and more, researched in the buildings
- Up to three computer opponents at once, everybody against everybody, on a bigger map
- Diplomacy: click a picture at the top right to offer a truce or an alliance, or to send gifts
- Scotland: Robert the Bruce and the schiltron, highlanders, light riders and tower houses
- Blasts throw people through the air; the computer runs from burning fuses and blows up walls
- Ireland: Brian Boru and his war horns, which put soldiers to flight, with javelins, ring farms and round towers
- Trade with other sides in peace, and allies who come to help
- A map with a river, a wooden bridge and two fords
- Carracks with guns and fire ships in the age of gunpowder; docks mend ships
- A bell (G) sends the citizens to shelter and back to work
- Winter with its own rules, and tracks in the snow
- Creative mode: undo, redo and goals with stars
- Sheep behind the houses for food, and wild boars that fight back
- In winter the river freezes: walk over the ice, or break it with stones and cannonballs
- Blow up the bridge with powder kegs, and build it again
- The Ottomans: archers on horses, janissaries, great bombards and the band of Süleyman
- The Hussites: flails, early hand guns and war wagons that Jan Žižka chains into a fort
- Poland-Lithuania: knights, Lithuanian riders with bows and winged hussars that storm at a gallop
- Signals in the sky (Alt + F) call allies to a place
- Rules of your own: costs, health, damage, speed, supplies, names and colours
- Scripts: write what happens in a game, try it out in fast forward, and play with it
- Suggested battles from history (menu, "Neue Partie"), or choose everything yourself
- F1 shows all keys, F4 the frame rate; sound and opponent are in the menu
- Esc pauses and opens the menu: save, load, new game (saved games stay in your browser)
- To build, select citizens and click a building in the bottom bar; green means it fits, R turns it,
  Shift places several, right-click or Esc cancels
- To train, click a town centre, barracks or stable; right-click the map to set the rally point
- WASD, arrow keys or the screen edge to scroll, mouse wheel to zoom, Q / E to rotate
- Minimap at the bottom right: click or drag to look there, right-click to send units; attacks on you blink
- L switches between our own look and a cartoon look
- Delete dismisses the selected units
- [`?units=300`](https://rts-poc.freax.games/?units=300) for the performance test

- Buttons at the top left switch music and sound effects on and off

## Sound credits

Music made with Suno (freaxnx01). Effects from CC0 recordings on OpenGameArt:
[sword clashes](https://opengameart.org/content/20-sword-sound-effects-attacks-and-clashes),
[swishes](https://opengameart.org/content/swishes-sound-pack),
[metal and wood](https://opengameart.org/content/100-cc0-metal-and-wood-sfx),
[RPG SFX](https://opengameart.org/content/80-cc0-rpg-sfx),
[tree](https://opengameart.org/content/tree-chop-fall-thud),
[rock](https://opengameart.org/content/breaking-rock),
[gunshots](https://opengameart.org/content/gunshots),
[cannon](https://opengameart.org/content/cannon-fire) and [its impact](https://opengameart.org/content/cannon-hit-wall),
[sheep](https://opengameart.org/content/sheep-baa),
[thunder](https://opengameart.org/content/100-cc0-sfx-2),
[birds](https://opengameart.org/content/ambient-bird-sounds),
[crickets](https://opengameart.org/content/crickets-ambient-noise-loopable),
[gulls](https://opengameart.org/content/solo-seagull-sound-effects) by Rango Mango,
[dog](https://opengameart.org/content/dog-barking-mono) by Brandon Morris,
and the [elephant](https://commons.wikimedia.org/wiki/File:Elephant_voice_-_trumpeting.ogg) from Wikimedia Commons.

### Voices

Synthetic speech, made with [Piper](https://github.com/OHF-Voice/piper1-gpl). The voice models were trained on:
[VCTK](https://datashare.ed.ac.uk/handle/10283/3443) (University of Edinburgh, CC BY 4.0),
[SIWIS](https://datashare.is.ed.ac.uk/handle/10283/2353) (University of Edinburgh, CC BY 4.0),
[Talrómur](http://hdl.handle.net/20.500.12537/104) (Reykjavik University, CC BY 4.0),
[BU-TTS](https://huggingface.co/datasets/techiaith/bu-tts-cy-en) (Bangor University, CC BY),
[Kasandra](https://huggingface.co/ondrazarici/Cassandra-Kasandra-piper-cz) by Ondřej Šimek (CC BY 4.0), and, all CC0:
[Thorsten-Voice](https://github.com/thorstenMueller/Thorsten-Voice),
[OHF voice datasets](https://github.com/OHF-Voice/voice-datasets) (Kerstin, Jirka, Darkman, Gosia),
[CSS10 French](https://www.kaggle.com/datasets/bryanpark/french-single-speaker-speech-dataset),
[MC Speech](https://www.kaggle.com/datasets/czyzi0/the-mc-speech-dataset),
[NST](https://www.nb.no/sprakbanken/en/resource-catalogue/oai-nb-no-sbr-17/) and
[NVCC](https://www.nb.no/sprakbanken/en/resource-catalogue/oai-nb-no-sbr-75/).

This repo holds the built page only.

## Credits

- Own look: models and figures made for this project, textures from [Poly Haven](https://polyhaven.com)
  and [ambientCG](https://ambientcg.com), CC0
- Cartoon look: [KayKit](https://www.kaylousberg.com) Medieval Hexagon Pack and
  Adventurers Character Pack by Kay Lousberg, [CC0](https://creativecommons.org/publicdomain/zero/1.0/)
- Built with [three.js](https://threejs.org) (MIT)
- Scripts run in [QuickJS](https://bellard.org/quickjs/) through [quickjs-emscripten](https://github.com/justjake/quickjs-emscripten) (MIT)
