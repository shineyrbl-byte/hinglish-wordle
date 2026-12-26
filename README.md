# Hinglish Wordle

Guess the five-letter Hinglish word in six tries. A new one every day.

**Play it: https://shineyrbl-byte.github.io/hinglish-wordle/**

![Hinglish Wordle](screenshot.png)

## How to play

Type five letters and press Enter. Green is the right letter in the right place. Yellow is in the word, but somewhere else. After two tries you can ask for a hint. There is one word a day, and as many practice words as you like.

## How it works

There are 135 words, each with its own hint. Everybody gets the same word on the same day, because the list is shuffled in a fixed way. Hinglish has no fixed spelling, so any five letters with a vowel count as a guess.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
