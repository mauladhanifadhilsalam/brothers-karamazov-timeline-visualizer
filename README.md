# brothers-karamazov-timeline-visualizer

The timeline of Dostoevsky's *The Brothers Karamazov* as a paper theatre in the look of a wood engraving. Jointed puppets on coloured strings play 137 scenes in the order they happen: 124 from the novel's own story, eight told inside it, and five from the author's life. It assumes that you have not read the novel.

- **The text under the stage**: in numbered steps that follow the action and say what somebody does and why. No step goes before it could be read, so where there is much to read the puppets wait. Pause with the button or the space bar; go to any step by its number or with the up and down arrow keys.
- **More about this scene**: extras, a quotation, and where the book tells it. Nobody has to open it to understand the scene. The play stops while it is open.
- **Introductions**: the main characters are introduced just before their first scene, without giving anything away. A fifteenth stop shows how things stand on the day the novel opens. They can be skipped.
- **Names over the puppets**: who is on stage and what they are to each other. They can be switched off.
- **People**: the family tree and everyone you have met so far, with a line on each and all the names they go by.
- **Scenes**: every scene as a small picture, with search.
- **Threads**: who is in each scene, where the book tells it, and where the two sums of 3,000 roubles go.
- **Debate**: ten questions. For each, what Ivan says, what Zosima says, and what Alyosha does, with the scenes in which they do it. The scenes that belong to a question also name it under “More about this scene”.
- **Show up to Book …**: scenes from later chapters stay behind the curtain.
- **The warning**: before the seven darkest of the stories that Ivan tells his brother (Book V, chapter 4) the curtain closes, and you can skip them. Next, Previous and the tour then pass them over too, until you choose to see them.
- **Tour** and **Sound**: play the whole novel through, and hear that everybody in it is made of paper: steps, bows and gestures rustle, and wind or fire lies very softly behind them. The wind is generated in the browser; paper, fire and single noises such as a shot are recordings in the public domain, listed in [snd/SOURCES.md](snd/SOURCES.md). They are loaded only once Sound is switched on.

## Running it

There is no build step. Serve the folder and open it:

```bash
python3 -m http.server 8000
```

Everything it needs is in the folder, Three.js and the typeface included, so it also runs without a connection.

## Putting it on Google Cloud Run

The `Dockerfile` packs the page together with a small web server (nginx, without root rights). There are no keys, no database and no settings. With the [gcloud command line](https://docs.cloud.google.com/sdk/docs/install), or in [Cloud Shell](https://shell.cloud.google.com), in this folder:

```bash
gcloud run deploy karamazov --source . --no-invoker-iam-check --concurrency 1000 --max 3
```

It asks for a region and whether it may switch on the services it needs, builds the container and prints the address of the page. The same command puts a new version online. Run it again now and then even if the page has not changed: the web server gets its security fixes only when the container is built.

- `--no-invoker-iam-check` opens the page to everybody. Otherwise only people with rights in your Google Cloud project can see it.
- `--concurrency 1000`: the first visit asks for about 75 files at once, and Cloud Run normally allows an instance only 80 requests at a time. This server can take many more.
- `--max 3`: at most three instances run at the same time, which limits what they can cost. Traffic is not limited by it. A first visit sends about 1.2 MB, and about 10 MB with every picture and the sound.

If the build stops because rights are missing, the account that builds needs the role Cloud Run Builder: [how to grant it](https://docs.cloud.google.com/run/docs/deploying-source-code). Cloud Run can also [build every push to GitHub by itself](https://docs.cloud.google.com/run/docs/continuous-deployment).

To try the same container on your own computer, with Docker, and then open http://localhost:8080:

```bash
docker build -t karamazov . && docker run --rm -p 8080:8080 karamazov
```

Keep in mind when you change the page:

- Most people only read the steps under the stage. So whatever is needed to understand a scene belongs there (`js/say-1.js` … `js/say-7.js`), and “More about this scene” (`js/data.js`) may only add to it.
- A new folder has to be added to the `Dockerfile`, or it is missing online.
- The browser may not load anything from other servers. To allow an exception, change `Content-Security-Policy` in `nginx.conf.template`.
- Browsers keep the files in `lib/` and `img/` for a day without asking. So give a new version of Three.js a new file name.

## Where things are

| File | What it holds |
| --- | --- |
| `js/data.js` | The scenes: titles, summaries, chapter references, the money, and the ten questions |
| `js/say.js`, `js/say-1.js` … `js/say-7.js` | The clock of the text under the stage, and the text itself, step by step, each with its second in the scene |
| `js/who.js` | Who everyone is, and the text of the introductions |
| `js/engrave.js` | The engraving renderer |
| `js/puppets.js`, `js/people*.js`, `js/poses.js` | The puppets, the cast, the poses, and how they get about: in how many steps, and with arms that never turn faster than paper can |
| `js/feet.js` | Where every foot stands. A scene only says where a body goes. This file finds a place on the floor for each foot, each paw and hoof, and each of the six feet of the insect; thigh, knee and ankle, or the hem of a robe, follow from it, so that nobody glides. The noise of the steps is read from the same plan |
| `js/sets*.js` | The scenery (`sets-5.js`: the introductions). Animals, carts and small figures that cross the stage have legs that step and wheels that turn (`limb`, `stump` and `turning` in `sets.js`) |
| `js/blood.js` | Blood and wounds: the few cuts that every scene shares, for floors and for figures |
| `js/cues*.js` | What happens in each scene, and the passages behind it (`cues-5.js`: the introductions, `cues-6.js`: the trial, `cues-7.js`: the Epilogue, `cues-8.js`: the author's own years, `cues-9.js`: Ivan's argument about God and his poem of the Grand Inquisitor, `cues-10.js`: the true stories that Ivan collects, `cues-11.js`: the women at the porch, love in action, and the stories Zosima tells from his life, `cues-12.js`: what he teaches, `cues-13.js`: Dmitri's confession in the summer-house, the only scenes that show the insect in the Karamazovs, `cues-14.js`: the stories and jokes of Fyodor, each on a stage of its own) |
| `js/stage.js` | Set changes, light, strings, camera, and the running of a scene, with ground that goes by under people who walk a long way. Also what happens when people touch: a cue lists each hold, kiss, blow and hand-over with its seconds and its exact place, and any other hand stops just before a neighbour |
| `js/sound-paper.js`, `js/sound-score.js`, `js/sound.js` | The noises: the wind, drawn in code, and where each take begins in the recordings; when each one is heard, read from the movements (a step, a bow and a gesture each have their rustle) and from two short tables, one for the background and one for single noises; and how they are mixed |
| `snd/` | The recordings of paper, card, fire and rain and of a few sharp noises, and [where they come from](snd/SOURCES.md) |
| `js/ui.js` | The captions, chart, search, debate, bookmark and tour |
| `js/names.js` | The names over the puppets and the People room |
| `img/` | The small pictures and portraits, rendered from the stage, and the icon for the browser tab |
| `lib/` | What others have made: [Three.js](https://threejs.org) 0.160.0 (MIT licence) and the typeface [Old Standard](https://fonts.google.com/specimen/Old+Standard+TT) (SIL Open Font License), each with its licence |
| `Dockerfile`, `nginx.conf.template`, `.dockerignore` | The container for Cloud Run: what goes into it, and how the files are sent |

Quotations are from Constance Garnett's 1912 translation.
