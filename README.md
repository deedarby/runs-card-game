# Runs

A browser version of the card game **Runs** for 2–5 players. Play against computer opponents, or pass-and-play with friends on one device.

The full rules are in [instructions.md](instructions.md).

## Play locally

No build step and nothing to install. Either:

- open `index.html` in a browser, or
- serve the folder and visit <http://localhost:8000>:

  ```sh
  python3 -m http.server 8000
  ```

## Publish on GitHub Pages

1. Create a repository on GitHub and push this folder to it:

   ```sh
   git init -b main
   git add .
   git commit -m "Runs card game"
   git remote add origin https://github.com/<your-user>/<your-repo>.git
   git push -u origin main
   ```

2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose **main** and **/ (root)**, and save.
4. After a minute the game is live at `https://<your-user>.github.io/<your-repo>/`.

All paths in the site are relative, so it works from any repository name.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `css/style.css` | Styling |
| `js/engine.js` | The rules, with no browser code — also runs in Node |
| `js/ui.js` | The interface and computer-player pacing |
| `tools/simulate.js` | Plays computer-vs-computer games to check the rules |
| `instructions.md` | The rules |
| `instructions.original.md` | The rules sheet as first received |

## Check the rules engine

```sh
node tools/simulate.js 300
```

This plays 300 games at each player count, with and without the Fresh Start variant, confirms that every game ends and that no card is lost or duplicated, and prints how long the games ran.
