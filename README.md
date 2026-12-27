# Playable Worlds — Indie Web Game Arcade

A static, zero-dependency game hub designed to showcase and launch your Render-hosted web games in new tabs.

## Featured Games
1. **Realms of Command** — https://realms-of-command.onrender.com/
2. **Mile 51** — https://mile51.onrender.com/
3. **Sparrow** — https://sparrow-nzly.onrender.com/
4. **Hookup** — https://hookup-game.onrender.com/
5. **Myma** — https://myma-rpg.onrender.com/

## Deploy to Render (Static Site)

### Option A: Deploy as its own repository (recommended)
1. Push the contents of `game-hub/` to a new GitHub repository.
2. In the [Render Dashboard](https://dashboard.render.com/), click **New → Blueprint** (it will automatically detect `render.yaml`) **or** click **New → Static Site**:
   - **Build Command:** *(leave empty)*
   - **Publish Directory:** `.`
3. Click **Create Static Site**.

### Option B: Deploy directly from this monorepo
1. In Render, click **New → Static Site** and connect this repository.
2. Set **Root Directory** to `game-hub`.
3. Set **Build Command** to empty and **Publish Directory** to `.`.

## Adding More Games Later
Open `app.js` and add a new object to the `GAMES` array with its `title`, `url`, `genre`, `shortDesc`, `image`, and `accent` color. Everything else (spotlight, filmstrip, filters, cards, and details modal) updates automatically.
