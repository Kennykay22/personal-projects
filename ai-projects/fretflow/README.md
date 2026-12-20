# FretFlow · Guitar Lesson Studio

**[Open the studio](https://fretflow-studio.longalbum.chatgpt.site/)** · [Soup](https://fretflow-studio.longalbum.chatgpt.site/?song=soup) · [Selfless](https://fretflow-studio.longalbum.chatgpt.site/?song=selfless) · [Unfold](https://fretflow-studio.longalbum.chatgpt.site/?song=unfold)

A friend had just picked up an electric guitar and couldn't find a tutorial for “Soup” by Sheryl’s Lips. FretFlow started with that one song. It shows where to put your fingers, when to strum and which chord comes next.

![Three FretFlow lessons with an animated guitarist above synchronized tablature](preview.jpg)

## Try a passage

Choose **Find song → Am → C** for a four-beat chord exercise. Set **Loop** to **Full song** to repeat. Tap any TAB column to pause at its start and check the fingering. Press **Play** to resume from that point. The exercise includes its own synthesized audio.

1. Open [Soup](https://fretflow-studio.longalbum.chatgpt.site/?song=soup) and choose **Electric** and **Beginner** to start at half speed.
2. Set **Loop** to **Current section**. Tap the section name on the artwork and choose **Chorus 1**.
3. Press **Start lesson**. Follow the highlighted column and brush the three thinnest strings from G to high e. Each number is a fret.
4. Switch to **Bass** for a single note at each cue. Bookmark your setup to return to it in **My library**.

## Lessons

| Song | Artist | Sections | How the timing works |
| --- | --- | ---: | --- |
| [Soup](https://fretflow-studio.longalbum.chatgpt.site/?song=soup) | Sheryl’s Lips | 10 | Individual strum times follow the recording through a key change. |
| [Selfless](https://fretflow-studio.longalbum.chatgpt.site/?song=selfless) | The Strokes | 10 | A 122 BPM grid places two rhythm cues in most bars. |
| [Unfold](https://fretflow-studio.longalbum.chatgpt.site/?song=unfold) | Sheryl’s Lips | 15 | Timed landmarks follow tempo changes through the quiet break. |

These are simplified rhythm arrangements. You can change the playing hand, tuning, count-in and speed, or show tabs and chords separately. Skill level sets the starting speed.

Other audio files can be played locally. Song titles and links can be saved for later. Automatic transcription is still a future feature. The browser stores saved setups in local storage and saved audio in IndexedDB. Clearing site data removes those saves.

## Run locally

Use Node.js 22 or newer. From this folder, run `npm start` and open [localhost:4174](http://localhost:4174/). From the repository root, the equivalent command is `npm run fretflow`. No dependency installation or build step is needed.

Run `npm test` from this folder to check cue order, section boundaries, guitar fingerings, bass positions and playback lookup across the three lessons.

The demo recordings and covers load from the live studio and require internet access. To use your own authorized local copies, place the corresponding files in `dist/assets/` using the names below. The arrangements rely on the same recording and starting offset.

| Lesson | Audio | Cover |
| --- | --- | --- |
| Soup | `track.m4a` | `soup.jpg` |
| Selfless | `selfless.m4a` | `selfless.jpg` |
| Unfold | `unfold.m4a` | `unfold.jpg` |

## How it works

The audio player's current time drives both the animated guitarist and the highlighted tab. Seeking or changing speed keeps them aligned because they read the same clock.

- [music.js](dist/music.js) builds the lesson timelines and looks up the current and upcoming chords.
- [drawing.js](dist/drawing.js) draws the skyline, player, guitar and hand positions with the Canvas 2D API.
- [app.js](dist/app.js) handles playback, tablature, practice settings and the local library.
- [wave.js](dist/wave.js) supplies the waveform previews for the three recordings.

Built by **Kenny** with assistance from **OpenAI Codex**. The recordings and cover art belong to their respective rights holders and are hosted separately. The bundled fonts include the [DM Sans](dist/assets/dmsans.LICENSE) and [Shrikhand](dist/assets/shrikhand.LICENSE) licenses.
