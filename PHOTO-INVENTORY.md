# Portfolio photographs

Keep the full-resolution JPEGs in the project root for rebuilding. Git tracks the web images and tiles. Run `python3 tools/prepare-photos.py` with Pillow to rebuild the responsive copies in `assets/portfolio/`. Captions and room assignments are in `content.js`. After editing them, run `node tools/render.mjs` to refresh the static page.

| Source file | Photograph | Exhibit |
| --- | --- | --- |
| 1794136938077-01.jpeg | Detail of a wide-brimmed hat and blue overalls on a figure holding a small picture | Archive |
| 1794137250696-01.jpeg | Full-length figure in a dark hat and blue overalls on a round base | Archive |
| 1794151760713-01.jpeg | Angled view of a mustached figure in patterned shorts holding a melting clock | The melting clock |
| 1794151814900-01.jpeg | Full-length figure in a striped jacket and blue boots cradling a melting clock | The melting clock |
| 1794151900592-01.jpeg | Close-up of the clock tucked under the figure’s arm | The melting clock |
| 1795513184764-01.jpeg | A painter beside a small bust on a stool and an easel with a flower painting | At the easel |
| 1795513225970-01.jpeg | Side view of the miniature studio with the painter reaching toward the bust | At the easel |
| 1795513331403-01.jpeg | Close-up of the gray bust against the painted flowers on the easel | At the easel, Look Closer |
| 1795540214418-01.jpeg | Full-length view of a mustached figure lifting a framed portrait | Archive |
| 1795540270211-01.jpeg | Close-up of the raised frame and the figure’s painted mustache | Archive |
| 1795540340098-01.jpeg | A figure raising a frame beside a figure in a green head covering | Archive |
| 1795540432435-01.jpeg | Seated figure in a plum dress and green head covering holding a portrait | Archive |
| 1795540484040-01.jpeg | Full-length figure in a green vest raising a miniature Starry Night | Starry Night |
| 1795540532295-01.jpeg | Close-up of the painted night sky between the figure’s raised hands | Starry Night, Look Closer |
| 1795540849007-01.jpeg | A red-bearded figure standing beside a suitcase stacked with paintings | Archive |
| 1795540884760-01.jpeg | Small canvases leaning against a pink suitcase at the figure’s boot | Archive |
| 1795540993758-01.jpeg | An ear surrounded by painted flowers on a miniature easel | Archive |
| 1795541078687-01.jpeg | Angled view of a standing figure with a cane beside a seated figure | Archive |
| 1795541314097-01.jpeg | Front view of the pair with the seated figure’s crossed legs visible | Archive |
| 1795541414280-01.jpeg | Portrait bust of a bearded man in an ochre hat and blue jacket | Archive |
| 1795547178859-01.jpeg | Front view of a red-haired portrait bust with a cat curled around the shoulders | Archive |
| 1795547274976-01.jpeg | Three-quarter view of the portrait bust and the cat’s striped tail | Archive |
| 1795551344369-01.jpeg | A hat-wearing figure standing beside a chair and small paintings | Archive |
| 1795551526389-01.jpeg | Two figures standing together, one wearing a tall hat | Archive |
| 1795551824058-01.jpeg | Close-up of the flower-crowned bust with the straw-hatted bust behind it | The flower crown, The Pair |
| 1795551856110-01.jpeg | The straw-hatted bust in focus with the flower-crowned bust behind it | The flower crown, The Pair |
| 1795551916257-01.jpeg | Front view of a red-bearded portrait bust in a jacket and waistcoat | Archive |
| 1795552152084-01.jpeg | Angled view of the red-bearded portrait bust against a dark background | Archive |
| 1795552454036-01.jpeg | A figure in a long coat lifting a small painting above its hat | Archive |
| IMG_4352.JPG | Full-length figure in blue and burgundy holding a miniature Sunflowers | Sunflowers |
| IMG_4359.JPG | Close-up of the miniature Sunflowers against a blue sweater and burgundy overalls | Sunflowers, Look Closer |

## Adding an artwork study

Each work in `content.js` can include a `study` with a title, an overview photograph, and a list of details. The easel entry is a complete example. A painting can reuse one photograph for the overview and every detail. Each detail has a stable URL fragment, a title, a caption, a photo number, and two sets of coordinates:

- `pin: [x, y]` locates the hotspot on the overview photograph.
- `region: [left, top, width, height]` frames a rectangle on the detail photograph.

Both use fractions of the upright image, measured from its top-left corner. Keep IDs stable when editing captions so shared links continue to work.

After adding root photographs, run `python3 tools/prepare-photos.py`. After changing a study’s photographs or crops, run `python3 tools/prepare-study-tiles.py`, then `node tools/render.mjs`. Text-only changes need just the render step. The tile builder uses Pillow and the catalog to generate 512-pixel Deep Zoom tiles and cropped previews. The render step creates a standalone study page and links it from the room and exhibit. The first work with a study also appears at the entrance.
