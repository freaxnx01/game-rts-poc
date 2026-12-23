# game-rts-poc

Graphics proof of concept for a browser strategy game: isometric camera, two medieval
villages, animated units, box selection and right-click movement. Playable so far: citizens gather
wood, gold and stone and put up buildings, which train new units. Units walk around obstacles and fight. No computer opponent yet.

**Play:** https://rts-poc.freax.games/

- Drag or click to select, right-click to walk
- To gather, select citizens and right-click a tree, gold or stone
- To attack, select soldiers and right-click an enemy or one of his buildings
- To build, select citizens and click a building in the bottom bar; green means it fits, R turns it,
  Shift places several, right-click or Esc cancels
- To train, click a town centre, barracks or stable; right-click the map to set the rally point
- WASD, arrow keys or the screen edge to scroll, mouse wheel to zoom, Q / E to rotate
- L switches between our own look and a cartoon look
- Delete dismisses the selected units
- [`?units=300`](https://rts-poc.freax.games/?units=300) for the performance test

This repo holds the built page only.

## Credits

- Own look: models and figures made for this project, textures from [Poly Haven](https://polyhaven.com)
  and [ambientCG](https://ambientcg.com), CC0
- Cartoon look: [KayKit](https://www.kaylousberg.com) Medieval Hexagon Pack and
  Adventurers Character Pack by Kay Lousberg, [CC0](https://creativecommons.org/publicdomain/zero/1.0/)
- Built with [three.js](https://threejs.org) (MIT)
