# How to edit your green info panels (no coding knowledge needed)

The green panel opens when someone clicks a point from your **Arsitektur** layer (churches, offices, plantations, stations and so on). The automatic OpenStreetMap railway stations are not affected and keep their normal small popup.

You only ever touch **two things**:

1. the file **`stations.js`** (all the words, photo names and button links)
2. the folder **`foto-stasiun`** (the photos themselves)

Everything else (the map, the data, the layer list) you leave alone.

---

## Part 1 - Open the project in VS Code

1. Open **VS Code**.
2. Click **File -> Open Folder...**
3. Choose your repo folder, **`Jember_Historical_Railway`** (the same folder GitHub Desktop uses), and click **Select Folder**.
4. If it asks "Do you trust the authors?", click **Yes, I trust the authors**.
5. On the left you now see a list of files. Click **`stations.js`** to open it.

> Tip: the colors in VS Code are only decoration. Green text starting with `//` is a *comment*, which is a note for you. The computer ignores it.

---

## Part 2 - Edit a station

Open `stations.js`. Each station is one block:

```js
"Rambipuji": {
    title: "Stasiun Rambipuji",
    photo: "foto-stasiun/rambipuji.jpg",
    text: `Your description here.

A blank line starts a new paragraph.`,
    buttonText: "Baca lebih Lanjut",
    buttonLink: "https://the-other-website.com",
},
```

| Line | What it does |
|---|---|
| `"Rambipuji":` | The place's name. It must be the same as the **`name`** column of your Arsitektur layer in QGIS (press F6 on the layer to see it). Capital letters don't matter, and for stations you can leave out "Stasiun". |
| `title` | The big title at the top of the panel. |
| `photo` | The photo's file name (see Part 3). Write `photo: "",` for no photo. |
| `text` | Your description. Keep it between the two backtick marks. |
| `buttonText` | The words on the white button. |
| `buttonLink` | The website the button opens in a new tab. It must start with `https://`. Write `buttonLink: "",` and the button disappears. |

**To change something:** click on the words, delete them, type your own. Keep the quote marks `" "` and the comma at the end of the line.

**To add a link inside your description:** `[the words people click](https://the-link.com)`

**To add a new station:**
1. Select a whole block, from the `"Name": {` line down to the `},` line.
2. Copy it (Ctrl+C), click on a new empty line under the last block, and paste (Ctrl+V).
3. Change the name, title, photo, text and link.

There is already a switched-off example (Station 2) at the bottom. Remove the `//` at the start of its lines to turn it on.

**Save with Ctrl+S.** A white dot next to the file name in VS Code means "not saved yet".

---

## Part 3 - Add a photo

1. In VS Code's file list on the left, right-click an empty area -> **New Folder** -> name it exactly **`foto-stasiun`** (only the first time).
2. Put your photo inside that folder. You can drag it from Windows File Explorer straight into the VS Code file list.
3. Rename the photo so it is simple: **lowercase, no spaces**, for example `rambipuji.jpg`.
4. In `stations.js`, write the same name: `photo: "foto-stasiun/rambipuji.jpg",`
5. Save with Ctrl+S.

**Photo size matters.** Phones have to download it. Aim for **under 1 MB** and about **1200 pixels wide**. If your photo is bigger (for example a 5 MB scan), shrink it first at **squoosh.app** (free, in the browser): drop the photo in, choose MozJPEG, and download the result.

The file name must match **exactly**, including `.jpg` vs `.jpeg` vs `.png`.

---

## Part 4 - Look at it before you publish (recommended)

Opening `index.html` by double-clicking works for the panel, but the street map behind it can show "blocked" tiles. A tiny local server fixes that.

1. In VS Code, click the **Extensions** icon on the far left (four squares).
2. Search **Live Server** (by Ritwick Dey), click **Install**. You only do this once.
3. In the file list, right-click **`index.html`** -> **Open with Live Server**.
4. Your browser opens the map. Click a station dot: the green panel should appear.
5. After you save a change in VS Code, the page refreshes by itself.

---

## Part 5 - Put it on the live website (GitHub Desktop)

1. Open **GitHub Desktop**. Make sure **Current repository** says `Jember_Historical_Railway`.
2. The **Changes** tab lists everything you edited or added (`stations.js`, your photos, and so on). Make sure the boxes are ticked.
3. Bottom left, in **Summary**, type a short note, for example `Add Rambipuji text and photo`.
4. Click the blue **Commit to main** button.
5. Click **Push origin** at the top. (If it says "Fetch origin", click that once, then Push appears.)
6. Wait **1 to 2 minutes**, then open your live link and press **Ctrl+Shift+R** (a hard refresh, so your browser doesn't show the old version).

Your link stays the same every time.

---

## If something goes wrong

| Problem | What to check |
|---|---|
| Clicking a point does nothing new | The name in quotes at the start of the block doesn't match the `name` column in QGIS. Open the Arsitektur attribute table (F6), copy the value from the `name` column, and paste it into `stations.js`. Also check you clicked an Arsitektur point and not an automatic OpenStreetMap station. |
| Nothing opens for any point | The layer name in `panelLayerNames` (top of `stations.js`) doesn't match your QGIS layer name. It is `["Arsitektur"]` by default. |
| The panel says "Photo not found" | The file name or folder name is spelled differently from what is in `stations.js` (check `.jpg` vs `.jpeg`, capital letters, spaces). Or the photo isn't in the `foto-stasiun` folder yet. |
| The whole map goes blank or no stations open | You probably deleted a quote `"`, a comma `,` or a bracket `}`. VS Code underlines mistakes in red. Press **Ctrl+Z** to undo until the red goes away. |
| The website didn't change after pushing | Wait 2 minutes, then Ctrl+Shift+R. Check on github.com that your latest commit is there. |
| The button doesn't show | `buttonLink` is empty, or doesn't start with `https://`. |
| Push fails with a "file too large" message | A single file is over 100 MB. Shrink big photos first (Part 3). |

**The safety net:** everything you push is saved in history. If you ever break something, tell me what happened (or send a screenshot) and we can fix or undo it.
