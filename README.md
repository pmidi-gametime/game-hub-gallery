# Arcade Grenade — Browser Game Armory

A static, zero-dependency game hub for **arcadegrenade.com** showcasing and launching your browser games directly at `/sparrow/`, `/hookup/`, `/realms/`, `/biome/`, and `/mile51/`.

## Featured Games
1. **Sparrow** *(Featured)* — https://arcadegrenade.com/sparrow/
2. **Hookup** — https://arcadegrenade.com/hookup/
3. **Realms of Command** — https://arcadegrenade.com/realms/
4. **Biome Battles** — https://arcadegrenade.com/biome/
5. **Mile 51** — https://arcadegrenade.com/mile51/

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
