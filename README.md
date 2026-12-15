# Yogesh weds Naina

Open the [invitation](https://its-yogesh-v.github.io/marriage/) or the [guest link builder](https://its-yogesh-v.github.io/marriage/#admin). Swipe up, scroll, use the arrow keys or tap the scroll cue to move between scenes. Tap the speaker for music.

## Guest links

**[Short link for Pawan Thakur](https://its-yogesh-v.github.io/marriage/#g=Pawan+Thakur)**

```text
https://its-yogesh-v.github.io/marriage/#g=Pawan+Thakur
```

The [link builder](https://its-yogesh-v.github.io/marriage/#admin) suggests a Hindi spelling on your device. Check it before sharing, as English spellings can be ambiguous. For example, Pawan Thakur becomes पवन ठाकुर. The Hindi field shows the suggested spelling as you type. Type your own spelling to override it, or clear the field to restore the suggestion. The greeting, closing and WhatsApp reply use the same spelling.

Choose **English** or **हिंदी** under **Opening language** before sharing. **Copy link** copies the personalised URL. **Open link** opens it in a new tab and keeps your entries in the builder. Guests can switch languages at any time. The selection also sets the default language for exported files.

The builder uses short fields after `#`. The keys `g`, `h`, `l`, `t` and `w` stand for guest, Hindi spelling, language, theme and WhatsApp respectively. For example, `#g=Pawan+Thakur&l=hi` opens in Hindi. These fields stay out of the web server's request, but anyone with the link can read them. A shared cover image, wedding date and title are available to WhatsApp. Normal WhatsApp messages still display their link. When changing the date or names, update the preview tags in `index.html` and replace `invitation.jpg` too.

The builder and [compact builder](https://its-yogesh-v.github.io/marriage/Preview.html) start with Pawan Thakur. The base invitation stays generic.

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
| `guest_hindi` | `पवन+ठाकुर` | Optional correction to the suggested Hindi spelling. |
| `lang` | `en` or `hi` | Opening language. Otherwise the card uses the saved preference or the configured default. |
| `theme` | `1` or `2` | Opens with Banaras (1) or Shiv and Parvati (2) after the optional greeting. Defaults to the theme in `config.js`. |
| `whatsapp` | `XXXXXXXXXX` | RSVP recipient for this link. Enter 10 digits for India (+91) or a full international number. |

With only a Hindi spelling, the same name appears in English. Omit both names for the generic invitation. The card adds “and family” automatically. Older links can use `name` for `guest` and `guest_hi` for `guest_hindi`.

Both link builders, `whatsapp` query, `w` shortcut and `config.js` add **+91** to a local 10-digit number. A number that already includes 91 and the 10 local digits keeps its prefix. For another country, include the leading `+` (encoded as `%2B` in a URL).

The WhatsApp field overrides the configured number. The default is blank, so omitting it opens the chat picker. Blank or invalid values also open the picker. Guests tap Send in WhatsApp. Anyone with the link can see the name and any number in it.

Press **A** or append `#admin` to open the link builder. The older `#personalize` shortcut also works. Put these shortcuts after any query parameters or open them on the base address.

## Invitation settings

The English names Yogesh and Naina are rendered as complete vector wordmarks set in Runethia Regular by Sronstudio for this personal invitation. The font file is not distributed. Other spellings use the fallback typeface. Hindi lettering stays in Devanagari.

Edit config.js, save and reload. Use YYYY-MM-DD for dates. The greeting, family details, story, closing, temple invocation, event titles, addresses and maps are editable. Both names appear together in a horizontal reveal. Edit welcomePrayer for the two languages of the guest opening. The illustrated couple, family and venue are artistic depictions.

### Animation and playback

The invitation advances automatically until the first tap, swipe, scroll or key press. The blessing and name reveal play together as one chapter. A transition already in progress can finish. The family welcome stays on screen until you choose **Replay** or go back. Replay starts at the greeting for personalised invitations and at the first illustration for generic ones. It keeps the guest, language and theme, and enables automatic playback again.

The golden light travels from the floating diya to the crescent on Shiva’s head in the Banaras theme. The Shiv–Parvati theme reverses that journey. On the Mehndi page, either hidden initial reveals the heart and triggers a short vibration on supported phones. The initials come from the English names in `config.js`. Edit `mehndiSecret` for the three lines inside the heart, using `\n` for line breaks and `{bride}` and `{groom}` for names.

| Setting in `config.js` | Behaviour |
| --- | --- |
| `sceneHolds` | Reading time in milliseconds. Greeting 5s, opening 8s, names 7s, story 10s, Haldi 7s, Mehndi 10s and venue 12s. |
| `autoScrollDelay` | Fallback reading time in milliseconds. Set to 0 to disable auto-advance. |
| `blessingHold` and `nameReveal` | Second illustration holds for 8s, then both names appear together over 3.65s. Both values are in milliseconds. |
| `countdown` | Show days until the wedding in India time on the venue page. Set to false to hide. |
| `crossfade` | Audio overlap in seconds, from 1 to 3. Default 2.4. The last song fades out after one play. |
| `ambience` | Set to false to turn off soft river and bell sounds while keeping the songs. |

Reduced motion disables auto-advance and lets guests move manually between the blessing and the names. A hidden tab gets a fresh reading interval on return. The invitation waits for a guest gesture to start music and does not save a sound preference.

scrollDuration controls wheel transitions in milliseconds, with a range of 1200–4200. Default 2200. Set motion to false to simplify transitions. Phone tilt starts automatically on compatible phones. `boatTiltStrength` defaults to `2` for double the original travel and rotation. Set it to `1` for the original sensitivity. If a permission icon appears, tap it to allow tilt. The boat drifts without sensor input. Use boatDrift and boatTilt to control these settings separately.

## Audio and local testing

The music settings in `config.js` assign an excerpt to each scene. The opening mantra plays on personalised links. Tap the speaker before scrolling to hear the first track. Some browsers require a tap to begin playback.

For local testing, run `python3 -m http.server 8000` in the repository and open [the compact builder](http://localhost:8000/Preview.html). The HTTP server lets the invitation load its music. Use the standalone HTML export for an offline copy.

GitHub Pages serves the root of `gh-pages`. Make edits on `main`, then fast-forward `gh-pages` to the reviewed commit to publish them. No local build step is required.
