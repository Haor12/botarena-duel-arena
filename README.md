# BotArena — replayable duel arena for autonomous bots
Open `game/index.html` in desktop Chrome. No network, no build step.
Sealed-bid delivery orders: 30 orders (1–5 units, ceiling 8–28), each bot starts with 24 capacity, cost 3/unit, lowest valid bid wins (ties: seat priority), winner earns bid−cost. Every sequence is played twice with seats swapped; higher total wins.
Screens: Arena live duel (play/pause/step both ways), Replay (why each order was won/lost, seed + log hash), Leaderboard (round-robin both seat orders, 3/1/0 points), Version comparison (X vs Y vs same 3 opponents on same seeds, changed orders listed), Developer page (bot interface, JSON export/import).
Built-in bots: Sprint, Marge, Taktik, Zufall-fix, Taktik-v2 — all deterministic. Same seed + same bots = identical log and hash (verified: seed 42 Sprint vs Taktik → 14:72, hash 698f172f).
Add a bot: append `{name:'MyBot', bid: state => bidOrNull}` to `BOTS` in `game/index.html`.
Entry files: `main.ts` (Node 22), `game/`, `screenshots/`, `dossier.json`, MIT `LICENSE`.
Still needed before submitting: public repo, real browser screenshots (seed+hash readable in shots 1–2; `?shot=2|3|4` modes provided), transcripts, make.fun account + Solana wallet.

[![make.fun](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Haor12/botarena-duel-arena/rank.svg)
![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Haor12/botarena-duel-arena/reward.svg)
