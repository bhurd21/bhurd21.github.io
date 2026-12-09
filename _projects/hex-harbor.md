---
title: Hex Harbor
description: An offline Catan clone.
image: /assets/images/hex-harbor/board-midgame.png
date: 2026-12-08
---

<a href="https://apps.apple.com/app/id6822102804" target="_blank" rel="noopener noreferrer" style="text-decoration:none" class="not-prose group my-8 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-lg">
  <img src="/assets/images/hex-harbor/icon.png" alt="Hex Harbor app icon" class="h-16 w-16 shrink-0 rounded-[22%] shadow ring-1 ring-black/10">
  <span class="min-w-0 flex-1">
    <span class="block text-lg font-semibold leading-tight text-gray-900">Hex Harbor</span>
    <span class="block text-sm text-gray-500">Offline strategy game for iPhone</span>
  </span>
  <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition group-hover:bg-blue-600">
    <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path d="M16.37 12.63c-.03-2.7 2.2-4 2.3-4.06-1.25-1.83-3.2-2.08-3.9-2.11-1.66-.17-3.24.98-4.08.98-.85 0-2.14-.96-3.52-.93-1.81.03-3.48 1.05-4.41 2.67-1.88 3.26-.48 8.1 1.35 10.75.9 1.3 1.97 2.75 3.37 2.7 1.35-.05 1.86-.87 3.5-.87 1.63 0 2.1.87 3.53.84 1.46-.02 2.38-1.32 3.27-2.62 1.03-1.5 1.46-2.96 1.48-3.03-.03-.01-2.84-1.09-2.87-4.32zM13.7 4.67c.74-.9 1.24-2.15 1.1-3.4-1.07.04-2.36.71-3.13 1.61-.69.8-1.29 2.07-1.13 3.29 1.19.09 2.4-.6 3.16-1.5z"/></svg>
    App Store
  </span>
</a>

This project started out of necessity. I was sitting at the gate in Logan Airport when the airline announced that my flight wouldn't have WiFi. That's rare these days, and it always seems to happen when I'm least prepared.

I've been playing a lot of Catan on my phone during flights. I started playing the board game with my family a few years ago, and it's become something of an obsession.

I play on **Colonist.io**, which as far as I can tell is the chess.com of Catan. It's a great iOS app with one flaw: it has no offline mode. Without a connection it won't even load.

### Why I Needed It

Mostly I play against bots. I like quick games at the fastest bot speed, which for me ran about 7 to 10 minutes. Waiting for the next train? Play Colonist. On the toilet? Play Colonist.

So at the gate with no connection, I started wondering what it would take to recreate the best parts of Colonist.io, but without the need for a network connection.

### Building It

With Claude Remote Control connected to my MacBook, I spun up a first working version in **Expo Go**. I played it, took notes on the UX, and fed those back in. I was genuinely impressed by what Fable 5.1 produced from a single prompt, especially since it had only just come out.

<div class="not-prose my-8">
  <p class="text-center text-gray-500 text-sm mb-2">Swipe or scroll to view the app</p>
  <div class="overflow-x-auto snap-x snap-mandatory flex gap-4 pb-4 -mx-4 px-4">
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/home.jpg" alt="Hex Harbor home screen" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/setup.png" alt="Setup draft with difficulty and board seed" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/your-turn.png" alt="Your turn, ready to roll the dice" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/board-midgame.png" alt="Mid-game board" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/trade-offer.png" alt="Trade sheet with bot replies" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/profile.png" alt="Player stats with dice histogram" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/game-over.png" alt="Game over results" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
    <div class="snap-center shrink-0"><img src="/assets/images/hex-harbor/stats.png" alt="All-time stats" class="h-[500px] rounded-lg shadow" loading="lazy"></div>
  </div>
</div>

Under the hood:

- **A pure TypeScript game engine.** Rules, bots and scoring live in a framework-free module with its own tests, including bot self-play to make sure every game finishes.
- **React Native + Expo**, with the board drawn in SVG. It also runs as a web build, which is how I took the screenshots on this page.
- **Everything stays on the device.** No account, no network code, no tracking. Saves, history and stats are all local.
- **Pixel art throughout**: tiles, pieces, logo and the home scene. I took inspiration from Balatro to use pixel art for this project.

Besides working offline, I wanted three improvements over the app that inspired it.

### 1. Quicker Bots

Hex Harbor has four bot speeds: **Slow, Normal, Fast and Instant**. At Instant the bots pause about 40 milliseconds between moves, so their whole turn is over before you can read it. You can change the speed any time from the menu, and the game log is one tap away if you want to catch up.

The setup draft is quick too. Any bots that pick before you are already placed by the time the board loads, so the first thing you see is your own settlement.

A full game at Instant speed now takes me 3 to 4 minutes.

<div class="not-prose my-8 flex flex-wrap justify-center gap-4">
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/bot-speed.png" alt="Menu with the bot speed slider" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Bot speed lives in the menu</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/game-log.png" alt="Game log" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">The log, turn by turn</figcaption>
  </figure>
</div>

Separate from speed, bots come in three difficulty levels, **Easy, Normal and Hard**, and every board is dealt from a visible **seed**, so a game you liked can be dealt again.

### 2. Trading That Doesn't Waste Your Time

On Colonist, the bots offer you trades on their turns. I almost never accepted them, and all they did was slow the game speed down.

In Hex Harbor the bots do not offer you trades, but you can offer them trades during your turn. Pick what you'll give and what you want, and all three bots answer right away. Tap one that says yes to make the deal.

<div class="not-prose my-8 flex flex-wrap justify-center gap-4">
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/trade-offer.png" alt="Offering a trade to the bots" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Offer a trade, see who accepts</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/trade-bank.png" alt="Trading with the bank" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Or just trade with the bank</figcaption>
  </figure>
</div>

### 3. Better In-Game and Career Stats

Tap any player mid-game to see their profile: cards, dev cards, knights, road length, buildings left, harbors, and a histogram of every dice roll so far. My favorite part is **expected production**, which compares the cards a player actually received with what their buildings should have earned on average. After a bad stretch, it tells you whether you were unlucky or just badly placed.

The last 20 finished games are saved on the device, and you can reopen any of them and replay it turn by turn. There's also an all-time view with win rate, average points, finishing place, fastest win, win streaks, and where your points come from (settlements, cities, development cards, longest road, largest army).

<div class="not-prose my-8 flex flex-wrap justify-center gap-4">
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/profile.png" alt="Player profile with dice histogram and expected production" class="mx-auto h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Dice histogram and expected production</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/history.png" alt="Recent games list" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Recent games</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/stats.png" alt="All-time stats" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">All-time stats</figcaption>
  </figure>
</div>

### A Walk Through a Game

A game starts with a snake draft: you and the three bots take turns placing a settlement and a road. Tap a spot once to preview it and tap it again to confirm.

<div class="not-prose my-8 flex flex-wrap justify-center gap-4">
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/setup-select.png" alt="Previewing a settlement spot" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Pick your starting spots</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/your-turn.png" alt="Your turn, ready to roll the dice" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Roll the dice</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/build-settlement.png" alt="Legal settlement spots highlighted" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Build where it's legal</figcaption>
  </figure>
</div>

Then it's the usual loop: roll, collect, trade, build. A seven moves the robber and makes anyone with too many cards discard, and development cards add knights, free roads and the rest.

<div class="not-prose my-8 flex flex-wrap justify-center gap-4">
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/robber.png" alt="Moving the robber" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Move the robber</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/steal.png" alt="Choosing who to steal from" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Pick a victim</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/dev-cards.png" alt="Development cards sheet" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Development cards</figcaption>
  </figure>
</div>

First to ten points wins, and the results screen breaks down where everyone's points came from.

<div class="not-prose my-8 flex flex-wrap justify-center gap-4">
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/game-over.png" alt="Game over results" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">Final scores</figcaption>
  </figure>
  <figure class="text-center">
    <img src="/assets/images/hex-harbor/final-board.png" alt="Final board" class="h-[460px] rounded-lg shadow" loading="lazy">
    <figcaption class="text-gray-600 mt-2 italic text-sm">The finished board</figcaption>
  </figure>
</div>

<a href="https://apps.apple.com/app/id6822102804" target="_blank" rel="noopener noreferrer" style="text-decoration:none" class="not-prose group my-8 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-lg">
  <img src="/assets/images/hex-harbor/icon.png" alt="Hex Harbor app icon" class="h-16 w-16 shrink-0 rounded-[22%] shadow ring-1 ring-black/10">
  <span class="min-w-0 flex-1">
    <span class="block text-lg font-semibold leading-tight text-gray-900">Hex Harbor</span>
    <span class="block text-sm text-gray-500">Offline strategy game for iPhone</span>
  </span>
  <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition group-hover:bg-blue-600">
    <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path d="M16.37 12.63c-.03-2.7 2.2-4 2.3-4.06-1.25-1.83-3.2-2.08-3.9-2.11-1.66-.17-3.24.98-4.08.98-.85 0-2.14-.96-3.52-.93-1.81.03-3.48 1.05-4.41 2.67-1.88 3.26-.48 8.1 1.35 10.75.9 1.3 1.97 2.75 3.37 2.7 1.35-.05 1.86-.87 3.5-.87 1.63 0 2.1.87 3.53.84 1.46-.02 2.38-1.32 3.27-2.62 1.03-1.5 1.46-2.96 1.48-3.03-.03-.01-2.84-1.09-2.87-4.32zM13.7 4.67c.74-.9 1.24-2.15 1.1-3.4-1.07.04-2.36.71-3.13 1.61-.69.8-1.29 2.07-1.13 3.29 1.19.09 2.4-.6 3.16-1.5z"/></svg>
    App Store
  </span>
</a>
