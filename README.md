# Jamuary 2027
A jam a day all through January in an attempt to get the creative juices flowing and discover some choice nuggets. Remix a track and save it to extract as much juice as possible.

## Post a jam
1. Name the file with the date and a title: `070127-head nod.mp3`
2. Upload it to the `jams` folder. The message box is the jam's note, if you want one.

The date, title, waveform, length, volume and day count are worked out from the file, and the site updates itself.

Each jam also gets a sleeve on its own: a colour that differs from the days around it, grooves drawn from the track, and an object that suits how bright it sounds. No object is used twice, and adding a jam leaves the earlier sleeves alone.

Every day gets its own address, such as `/7/` for day 7. Its link shows that jam's sleeve when posted in a chat or on social, and the site's main link shows the newest one.

GitHub's upload page takes files up to 25 MB, so use MP3 for longer jams.

To add or change a note later, edit `notes.txt`. If a file name has no date, GitHub marks the run as failed and names the file; the rest of the site still updates.

## Remixes
"Make your own jam" chops a day's jam into a new one. Anyone can download it, copy a link to it, or add it to that day, where it shows at once under Remixes.

A remix is kept as a day and a number, and the player turns that back into sound. So replacing a day's MP3, or changing `plan()` in `player.html`, changes the remixes already saved.

The numbers are kept by a small Netlify project, jamuary2027-remixes, whose code is in `remix-store`. To take a remix down, delete its entry there under Data & Storage, Blobs: `2/…-168386` is day 2, remix 168386.

## Set up once
In the repository's Settings, under Pages, choose "GitHub Actions" as the source.

## Run it locally
`python3 build.py && python3 -m http.server -d dist` (needs ffmpeg, numpy and Pillow)

## Credits

The sleeve objects are from the Smithsonian National Museum of American History, released as CC0 through Smithsonian Open Access. `assets/objects.json` links to each record. Font licences are in `assets/FONT-LICENCES.txt`.
