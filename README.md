# PassCraft: Strong and Memorable Password Generator

A free web app that creates passwords in two ways: random passwords that are hard to guess, and word-based passphrases that are easy to remember. Everything runs in your browser, so no password is ever sent anywhere.

**Live site:** [passcraft.space](https://passcraft.space)

![PassCraft home page](hero.png)
*The PassCraft home page. The green note under the title tells users their passwords never leave the browser.*

## Table of Contents
- [Features](#features)
- [Tools](#tools)
- [Contributors](#contributors)
- [Overview](#overview)
- [How It Works](#how-it-works)
- [Screenshots](#screenshots)
- [How to Use and Run It](#how-to-use-and-run-it)
- [Outcome](#outcome)
- [Technical Details](#technical-details)
- [Reflections](#reflections)
- [Next Steps](#next-steps)
- [License](#license)
- [Citations](#citations)

## Features

- **Memorable passwords:** builds a passphrase from themed words (Animals, Foods, Nature, Space, Weather)
- **Random passwords:** mixes uppercase, lowercase, numbers and symbols, at any length from 1 to 30
- **Strength meter:** rates each random password as Weak, Medium or Strong
- **One-click copy** to the clipboard, with a message if copying fails
- **Private by design:** no accounts, no server, nothing stored
- **Works on phones and laptops**

## Tools

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Hosted%20on-Vercel-000000?style=flat&logo=vercel&logoColor=white)

- **HTML and CSS:** page layout, responsive design, 5 pages (Home, About, Privacy, Terms, Contact)
- **JavaScript:** password logic, strength scoring, Clipboard API
- **Deployment:** Vercel with a custom domain, Vercel Web Analytics, sitemap and robots.txt for search engines

## Contributors

Solo project by **Chetan Kumar**: design, code, deployment and domain setup.

## Overview

Most people know they should use strong passwords, but strong passwords are hard to remember, so people reuse the same weak one everywhere. PassCraft gives two options depending on what you need:

- **Need something you can remember?** Pick two or more word themes and get a passphrase like `HawkSausage`, then add numbers or a symbol to make it stronger.
- **Saving it in a password manager?** Pick the character types and length, and get a random password like `Q4iBdjf6eme2`.

Both run entirely in the browser. The site has no database and never sees the passwords it makes.

## How It Works

1. **You pick your options:** word themes for a passphrase, or character types and length for a random password.
2. **The browser builds the password:** it picks random words or characters from the lists you chose.
3. **It checks the strength** (random passwords only) and shows a colored bar.
4. **You copy it** with one click.

```mermaid
flowchart LR
    A[User picks options] --> B{Which generator?}
    B -->|Memorable| C[1 random word per chosen theme<br>+ optional numbers / symbol]
    B -->|Random| D[Random characters<br>from chosen types]
    D --> E[Strength meter]
    C --> F[Copy to clipboard]
    E --> F
```
*Everything in this diagram happens inside the user's browser.*

## Screenshots

| Memorable passwords | Random passwords |
|:---:|:---:|
| <img src="memorable.png" width="420" alt="Memorable password generator"> | <img src="random.png" width="420" alt="Random password generator"> |
| Two themes picked (Animals and Foods), with each word capitalized | Upper, lower and numbers at length 12, rated Strong |

<p align="center"><img src="mobile.png" width="260" alt="PassCraft on a phone"></p>
<p align="center"><em>The same page on a phone screen.</em></p>

## How to Use and Run It

**Use it online:** go to [passcraft.space](https://passcraft.space), choose your options, click **Generate Password**, then **Copy Password**.

**Run it on your own computer.** There's nothing to install and no build step.

1. Clone the repo:
   ```bash
   git clone https://github.com/chetanbuilds/PassCraft.git
   cd PassCraft
   ```
2. Start a simple local server. The copy button needs one, because browsers only allow clipboard access on secure pages or `localhost`:
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

| File | What it does |
|---|---|
| `index.html` | Main page with both generators |
| `script.js` | Password logic, strength meter and copy buttons |
| `style.css` | Layout, colors and mobile styles |
| `about.html`, `privacy.html`, `terms.html`, `contact.html` | Supporting pages |
| `sitemap.xml`, `robots.txt` | Help search engines find the site |
| `hero.png`, `memorable.png`, `random.png`, `mobile.png` | Screenshots used in this README |

## Outcome

- **Live on a custom domain** at passcraft.space, hosted on Vercel.
- **2 generators**, **5 word themes** with 50 words each (250 words), and random passwords from 1 to 30 characters.
- **About 850 lines** of HTML, CSS and JavaScript, written by hand with no frameworks.
- **Built for real visitors:** privacy policy, terms page, search engine setup and analytics.

## Technical Details

**Random generator**
- The character pool is built from the boxes you check: 26 uppercase, 26 lowercase, 10 numbers, 19 symbols.
- Each character is picked at random from that pool.

**Memorable generator**
- Picks 1 random word from each theme you check, in a fixed order (Animals → Foods → Nature → Space → Weather).
- At least 2 themes are required. Optional: capitalize each word, add 3 random digits, add 1 symbol.

**Strength meter**
- Gives 1 point each for: 8+ characters, 12+ characters, an uppercase letter, a lowercase letter, a number, and a symbol.
- 0–2 points = Weak, 3–4 = Medium, 5–6 = Strong.

## Reflections

- **Two generators instead of one.** People have different needs: someone with a password manager wants the strongest random string, while someone typing it on their phone wants words. Offering both was a better fit than one "best" option.
- **No server on purpose.** Keeping everything in the browser made the site private by default and free to host. The tradeoff is that there are no saved settings or history.
- **Easy defaults, stronger options.** The memorable generator starts simple (two themes, capitalized words) so new users get a result right away. Turning on more themes, numbers and a symbol makes the passphrase much harder to guess, and every extra theme multiplies the possible combinations by 50.
- **Requiring at least two themes.** A single word is too easy to guess, so the generator asks for at least two before it creates anything.

## Next Steps

- Add a strength meter to the memorable generator too.
- Let users pick how many words to use, including more than one word from the same theme.
- Use the site's analytics to see which generator people use more and which options they pick, then improve the defaults based on that.

I'd love feedback, especially on making passphrases both strong and easy to remember. Feel free to open an issue or reach out:
- LinkedIn: [linkedin.com/in/chetanbuilds](https://www.linkedin.com/in/chetanbuilds/)
- Email: chetankumar05x@gmail.com

Thanks for reading!

## License

MIT License. See the `LICENSE` file.

## Citations

- MDN Web Docs, *Clipboard: writeText() method*: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
- Vercel, *Web Analytics*: https://vercel.com/docs/analytics
