# Yogesh weds Naina

Open the [invitation](https://its-yogesh-v.github.io/marriage/) or the [guest link builder](https://its-yogesh-v.github.io/marriage/#admin). Swipe up to continue or down to go back. A wheel, arrow keys and the on-screen arrows also work. The invitation plays automatically. The speaker is at the top right and the language switch is at the bottom right.

## Choose the sending family

The link builder starts with **Groom**. Switching to **Bride** changes the order of the names throughout the card and the WhatsApp RSVP reply. Each name keeps its own family details.

| Invitation | Haldi | Mehndi |
| --- | --- | --- |
| [Yogesh weds Naina](https://its-yogesh-v.github.io/marriage/) | 23 April 2027 | 24 April 2027 |
| [Naina weds Yogesh](https://its-yogesh-v.github.io/marriage/#s=b) | 24 April 2027 | 24 April 2027 |

Choose **Groom** or **Bride** for the invitation. Each side uses its fixed schedule from `config.js`. Haldi appears first even when both events fall on 24 April. Older links with custom dates now follow the selected family’s schedule.

## Guest links

**[Short link for Pawan Thakur](https://its-yogesh-v.github.io/marriage/#g=Pawan+Thakur)**

```text
https://its-yogesh-v.github.io/marriage/#g=Pawan+Thakur
```

The [link builder](https://its-yogesh-v.github.io/marriage/#admin) suggests a Hindi spelling on your device. Check it before sharing, as English spellings can be ambiguous. For example, Pawan Thakur becomes पवन ठाकुर. Expand **Hindi spelling** to see the automatic spelling or enter a correction. Closing the dropdown keeps your correction. Clearing it or editing the guest name restores automatic spelling. The greeting, closing and WhatsApp reply use the same spelling.

The **EN / हिंदी** switch at the top of the builder changes only the builder interface. Your browser remembers that preference separately. Choose **English** or **हिंदी** under **Opening language** to set the language guests see first. **Copy link** copies the personalised URL. **Open link** opens it in a new tab and keeps your entries in the builder. Guests can switch languages at any time.

The builder uses short fields after `#`. The keys `g`, `h`, `l` and `t` stand for guest, Hindi spelling, language and theme respectively. For example, `#g=Pawan+Thakur&l=hi` opens in Hindi. Use `s=b` for the bride. [Pawan Thakur’s bride-side invitation in Hindi](https://its-yogesh-v.github.io/marriage/#g=Pawan+Thakur&l=hi&s=b) uses the bride’s dates. These fields stay out of the web server's request, but anyone with the link can read them. A shared cover image, wedding date and title are available to WhatsApp. Normal WhatsApp messages still display their link. When changing the date or names, update the preview tags in `index.html` and replace `invitation.jpg` too.

The guest name starts blank. Enter a name to personalise the invitation or leave it empty for a generic link.

Every invitation starts with the Ganesha greeting. **Invite with family** is checked by default in the builder. Leave the guest fields blank for “You and your family” or uncheck the box for “You”. The same choice applies to the closing. Names that already end in “and family” keep their original wording.

For an individual invitation, use [Pawan Thakur alone](https://its-yogesh-v.github.io/marriage/#g=Pawan+Thakur&f=0) or [an unnamed invitation for one](https://its-yogesh-v.github.io/marriage/?family=0). The compact field is `f=0`.

### WhatsApp invitations

**Share on WhatsApp** shares only the URL from **Copy link**. Choose a guest chat, wait for the preview if available and tap Send. WhatsApp controls the preview and can display the URL alongside it. The invitation’s WhatsApp button directs guest replies to the selected family’s number in `config.js`. WhatsApp may show the same public cover for either family. The personalised invitation opens in the selected order.

### Full query format

[Pawan Thakur’s invitation](https://its-yogesh-v.github.io/marriage/?guest=Pawan+Thakur) · [Krishna Thakur’s invitation](https://its-yogesh-v.github.io/marriage/?guest=Krishna+Thakur)

```text
https://its-yogesh-v.github.io/marriage/?guest=Pawan+Thakur
```

[English and Hindi example](https://its-yogesh-v.github.io/marriage/?guest=Pawan+Thakur&guest_hindi=पवन+ठाकुर&lang=en&theme=1)

```text
https://its-yogesh-v.github.io/marriage/?guest=Pawan+Thakur&guest_hindi=पवन+ठाकुर&lang=en&theme=1
```

All query parameters are optional. Start with `?`, join fields with `&` and use `+` for spaces.

| Parameter | Example | What it controls |
| --- | --- | --- |
| `guest` | `Pawan+Thakur` | English name on the Ganesha greeting and the family welcome. |
| `family` | `0` or `1` | Set to `0` to omit the family wording. Defaults to `1`. |
| `guest_hindi` | `पवन+ठाकुर` | Optional correction to the suggested Hindi spelling. |
| `lang` | `en` or `hi` | Opening language. Otherwise the card uses the saved preference or the configured default. |
| `side` | `groom` or `bride` | Name order and ceremony schedule. Defaults to groom. |
| `theme` | `1` or `2` | Opens with Banaras (1) or Shiv and Parvati (2) after the Ganesha greeting. Defaults to the theme in `config.js`. |
| `v` | Automatic | Deployment timestamp added by the builder. Older links still work. |

With only a Hindi spelling, the same name appears in English. Omit both names for the generic invitation. The card includes family by default. Older links can use `name` for `guest` and `guest_hi` for `guest_hindi`.

In `config.js`, set `whatsapp` for groom-side and default invitations and `brideWhatsapp` for bride-side invitations (`#s=b` or `?side=bride`). Use a 10-digit Indian number (the invitation adds +91), or a full international number with country code. A blank or invalid setting opens the WhatsApp chat picker. Guests review the message and tap Send.

Both numbers are public in the site source and Git history. The builder omits them from guest links. Older `whatsapp` and `w` parameters are ignored, so existing invitations use the number for the selected family.

The old `Preview.html` bookmark redirects to the same builder. Press **A** or append `#admin` to open the link builder. The older `#personalize` shortcut also works. Put these shortcuts after any query parameters or open them on the base address.

## Invitation settings

The English names Yogesh and Naina are rendered as complete vector wordmarks set in Runethia Regular by Sronstudio for this personal invitation. The font file is not distributed. Other spellings use the fallback typeface. Hindi lettering stays in Devanagari.

Edit config.js, save and reload. Use YYYY-MM-DD for dates. The greeting, family details, story, closing, temple invocation, event titles, addresses and maps are editable. Both names appear together in a horizontal reveal. Edit welcomePrayer for the two languages of the guest opening. The illustrated couple, family and venue are artistic depictions.

### Animation and playback

A tap, swipe, scroll or navigation key pauses automatic scene changes. They resume 10 seconds after the last interaction, including when a transition was already underway. Music and interactive effects stay active while you explore. Scroll back from the names to revisit the blessing, then back again to return to the opening. The final family welcome stays on screen. **Replay** keeps the guest, side, dates, language and theme.

The names tilt slightly and catch a moving highlight after the earring reveal on compatible phones. Tap the phone icon on the boat or names scene if the browser requires permission. Set `nameTilt` to false to switch off the lettering effect independently of `boatTilt`. No sensor data is sent anywhere.

The golden light travels from the floating diya to the crescent on Shiva’s head in the Banaras theme. The Shiv–Parvati theme reverses that journey. On the Mehndi page, either hidden initial reveals the heart and triggers a short vibration on supported phones. The initials come from the English names in `config.js`. Edit `mehndiSecret` for the three lines inside the heart, using `\n` for line breaks and `{bride}` and `{groom}` for names.

| Setting in `config.js` | Behaviour |
| --- | --- |
| `sceneHolds` | Reading time in milliseconds. Greeting 11.5s, opening 8s, names 7s, story 10s, Haldi 7s, Mehndi 10s and venue 12s. |
| `resumeAfterIdleSeconds` | Seconds of inactivity before automatic scene changes resume. Defaults to 10. |
| `autoScrollDelay` | Fallback reading time in milliseconds. Set to 0 to disable auto-advance. |
| `blessingHold` and `nameReveal` | Second illustration holds for 8s, then both names appear together over 3.65s. Both values are in milliseconds. |
| `countdown` | Show days until the wedding in India time on a separate line below the venue heading. Set to false to hide. |
| `crossfade` | Audio overlap in seconds, from 1 to 3. Default 2.4. The last song fades out after one play. |
| `ambience` | Set to false to turn off soft river and bell sounds while keeping the songs. |

Reduced motion disables tilt and automatic scene changes. Hiding the tab or opening the builder pauses playback. Music starts automatically where allowed. If the browser blocks audio, tap the invitation or the speaker. Muting lasts for the current visit.

scrollDuration controls wheel transitions in milliseconds, with a range of 1200–4200. Default 2200. The Mehndi lights take 3650 ms at this setting and scale with scrollDuration up to 5200 ms. Scroll back to reverse the effect. Set motion to false to simplify transitions. Phone tilt starts automatically on compatible phones. `boatTiltStrength` defaults to `2` for double the original travel and rotation. Set it to `1` for the original sensitivity. If a permission icon appears, tap it to allow tilt. The boat drifts without sensor input. Use boatDrift and boatTilt to control these settings separately.

## Getting the latest invitation

The builder adds a short release stamp before the guest details, for example `?v=t1abcd#g=Pawan+Thakur`. The invitation checks the publication date on opening, when the tab becomes visible again, on reconnecting and hourly while visible. It requests only the page headers, without guest details. A newer release opens in the same tab and keeps the original guest options. A failed check leaves the current invitation usable.

GitHub Pages supplies the timestamp automatically. When editing `config.js` or `builder.js`, also refresh its `?v=` reference in `index.html`. Use the first eight characters of `git hash-object <filename>`. In-app message thumbnails can refresh separately from the invitation.

## Mobile loading

Keep the `assets/` folder alongside `index.html`. The greeting loads its own illustration and fonts first. After the greeting appears, the next two scenes load in order. The remaining artwork loads one scene at a time during idle periods. Navigation changes the download order. Background loading pauses when the page is hidden or the builder is open. Browsers reporting Data Saver or a 2G connection fetch just one scene ahead and skip speculative music downloads.

If artwork takes longer than 220 ms to arrive during navigation, the current scene stays visible and a golden light pulses above the bottom edge. The light stays still with reduced motion. A failed download can be retried automatically or by tapping the retry button. Reconnecting retries the missing artwork, fonts and current music while keeping the guest’s place.

If a song is delayed or unavailable, the previous track continues playing until the new one can crossfade in. When no previous track is playing, a local instrumental covers a failed request. Guests who muted the invitation stay muted. This is progressive loading, so a first visit still needs an internet connection.

The WebP illustrations, SVG and WOFF2 fonts have the first 12 characters of their SHA-256 digest in their filenames. When replacing a file, give it the new digest and update every reference in `index.html`, including the greeting preload. For a changed audio clip, update its digest in `musicVersions` instead. Keep the previous files available for guests who already have the invitation open.

## Audio and local testing

The music settings in `config.js` assign an excerpt to each scene. The opening mantra plays on personalised links.

For local testing, run `python3 -m http.server 8000` in the repository and open [the link builder](http://localhost:8000/#admin). The HTTP server lets the invitation load its music.

GitHub Pages serves the root of `gh-pages`. Make edits on `main`, then fast-forward `gh-pages` to the reviewed commit to publish them. No local build step is required.
