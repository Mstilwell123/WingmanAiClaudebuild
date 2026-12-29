# WingmanAI (Claude build)

Helps a person check a high-stakes situation before they sign, pay or decide.
Release 1 has home and search, a scam emergency path, Medical, and Car Accident.
The next step adds a guided check (`src/lib/guide.ts`, plain matching rules, no AI) and six phone scam topics.

**Status: preview for testing.** Content has not had legal review. Do not give it to real users yet.

## Run it

```bash
npm install
npm run dev
```

## Check it

```bash
npm test
npm run e2e
```

`npm run e2e` builds the app and needs Chromium (`npx playwright install chromium` the first time).

## Rules the code follows

- No accounts, analytics or server storage. What people enter stays in their browser (IndexedDB) until they share it.
- One exception, by choice: a person can send one recording to be turned into text (`src/lib/transcribe.ts` to `api/transcribe.ts` to Deepgram). The app asks every time. It is off until `DEEPGRAM_API_KEY` and `TRANSCRIBE_CODE` are set in the hosting settings. The tester code keeps strangers from running up the bill, so replace it with real limits before launch.
- The microphone starts only when the person taps a button. Every topic opens with a listening card (`src/pages/Listen.tsx`, words in `src/data/listen.ts`): ask first, tell an officer, or record a note after a scam call. Listening continues across pages, always shows a stop button, and stops and saves when the app is left. The walkaround video shows a recording notice, asks the person to say it out loud, and lets them turn sound off.
- Safety questions come before capture. A danger answer shows 911 and no coaching.
- Every coaching item in `src/data` names its source. Tests fail if one doesn't.
- Category IDs look like `cat-85` and case IDs like `case-085`, so they can't be mixed up.

## Before release

- [ ] Legal review of all wording, routes and accident content, including state rules on recording sound
- [ ] Re-check every entry in `src/data/routes.ts` on release day. `checked` is the date it matched the official source in a web search; nobody has called the numbers yet
- [ ] Open and read every source page linked in `src/data/medical.ts` and `src/data/scams.ts` (accident pages are checked by `scripts/check_quotes.py`)
- [ ] Match Medical content to the reviewed case library
- [ ] Test on real iPhones and Android phones: camera, dialer, sharing, offline, VoiceOver and TalkBack
- [ ] Remove the preview banner and the `noindex` tag

## Hosting

Static files. `vercel.json` sets page routing and security headers.
