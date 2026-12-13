# Adding a missionary to giftcanada.org

Each missionary is one small file in the `_missionaries` folder. GitHub Pages builds the site
by itself when the change is on `main`; nothing else needs editing. The new person appears on:
the home page, the Our Missionaries page, their own profile page and the Donate page.

1. Copy `_missionaries/arnold-payas.md` to a new file named after the person, lowercase with
   dashes, for example `_missionaries/maria-santos.md`. That becomes giftcanada.org/missionaries/maria-santos/
2. Put a square photo (at least 800 x 800) in `images/site/`, for example `images/site/maria-santos.jpg`.
3. Fill in the fields at the top:
   - `name`: full name as it should appear
   - `short_name`: how buttons should say it ("Support Maria")
   - `order`: position on the page (1 comes first)
   - `photo`: the photo path from step 2
   - `focus`: one line about their ministry (no country names for now)
   - `since`: the year they joined GIFT (or delete the line)
   - `summary`: one or two sentences for the card
   - `designation`: what donors write in the memo, for example `For Maria Santos`
   - `prayer`: two or three prayer requests
4. Under the second `---`, write a few short paragraphs about them.

Before publishing: the missionary must agree to their name, photo and story being public, and
the donation wording should be confirmed with GIFT's accountant (see the proposal).
