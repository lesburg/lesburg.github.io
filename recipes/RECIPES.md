# How to format a recipe

Every recipe on the site has the same layout, so start from an existing page and replace the content.

- **With step photos:** copy `french-onion-soup/` or `paprikas-csirke/`
- **Without photos:** copy `popovers/` or `pasta-bolognese/`

Leave the `<style>` and `<script>` blocks as they are. They handle phone and desktop layouts, dark mode, printing, enlarging photos and the "Keep screen on" box.

## Checklist for a new recipe

1. Make a folder in `recipes/` named after the recipe, in lowercase with hyphens (`french-onion-soup`). It holds:
   - `index.html`, the recipe, with any photos embedded in it
   - `thumb.jpg`, the picture for the recipes list
   - `LICENSE.txt`, only for Charles's own recipes
2. Add the recipe to `recipes.js`, in alphabetical order by name.
3. In `recipes/index.html`, raise the number after `recipes.js?v=`. Otherwise browsers may keep showing the old list.
4. Check the page on a phone-width and a desktop-width screen, in light and dark mode, and in print preview. Search for an ingredient on the recipes page.

If a recipe's folder is ever renamed, leave a page at the old address that sends people to the new one, like `matzo-ball-soup/index.html`.

## Page layout, top to bottom

1. **Link back** to Recipes.
2. **Title**, with only the first word capitalized ("French onion soup"). Use the same name in `<title>`, `apple-mobile-web-app-title` and `recipes.js`.
3. **Subtitle**, a few words with no period ("Topped with toast and melted Gruyère"). Use the same words for `about` in `recipes.js`.
4. **Note**, one or two sentences: how many it serves, and what can be made ahead.
5. **Links to each part** ("Onion steps", "Soup steps"), then "Keep screen on".
6. **Timing**, always these three, each with a short explanation:
   - Total time
   - Active work
   - Unattended cooking
7. **Ingredients**, grouped under small headings by part of the dish, ending with a "You'll also need" line for equipment.
8. **Steps**, in parts, each with a heading that says what you're doing or when ("Make the soup", "The day before").
9. **Footer**, see below.

## Ingredients

- Put the amount in bold, then the ingredient. Preparation, size or "Optional" goes in small text underneath.
- Abbreviate units: `tsp`, `tbsp`, `oz`, `lb`. Write "cup" in full.
- Use fraction characters (½, ¼, ⅔), not 1/2.
- List ingredients with no set amount without bold, and say how much in the small text ("One slice for each bowl").

```html
<li><label><input type="checkbox" autocomplete="off"><span><b>1 stick</b> unsalted butter <small>8 tbsp</small></span></label></li>
```

## Steps

- **Give the amounts in the steps**, in bold, the first time each ingredient is used, so there is little need to look back at the list. They must agree with the list. If an ingredient is used in two places, the two amounts add up to the amount listed.
- Spell out units in the steps: teaspoons, tablespoons, ounces, pounds.
- Give each step a short heading. If it takes a set time, put the time next to the heading.
- Put heat levels and oven temperatures in bold (**medium-low**, **425°F**).
- Keep sentences short and plain, and say how to tell when the step is done.
- Put make-ahead notes and optional advice in a `tip` paragraph.
- Use `&nbsp;` between a number and its unit so they stay on the same line.
- Number the steps straight through the parts of one dish. If the second part has to start at 7, use `start="7" style="counter-reset: step 6"`. Start again at 1 only for a separate dish, like the nokedli.

```html
<li>
  <h3>Soften, covered <span class="time">10 min</span></h3>
  <p>Add the onions and <b>2&nbsp;teaspoons kosher salt</b> to the pot and stir to mix.</p>
  <p class="tip">You can do this up to 1 day ahead.</p>
</li>
```

## Step photos

- **No faces.** Crop them out before the photo is added, because earlier versions of a file stay in the site's history.
- Remove the photo's saved details, which can include the location where it was taken.
- Convert to WebP in standard color (sRGB), 600 × 800 for tall photos or 800 × 600 for wide ones, and about 20 to 70 KB each.
- Embed each photo in the page, so the recipe stays one file.
- Photos are cropped to 4:3 on the page and open in full when tapped. Set the second number in `object-position` to choose which part shows (0% is the top, 100% the bottom). Add the class `square` for a taller crop.
- Put two or four related photos side by side with `photos two`.
- Describe the photo in both `alt` and `aria-label`.

```html
<div class="photos two">
  <button type="button" class="photo" aria-label="Enlarge photo: DESCRIPTION"><img src="data:image/webp;base64,..." width="600" height="800" alt="DESCRIPTION" style="object-position:50% 50%"></button>
  <button type="button" class="photo" aria-label="Enlarge photo: DESCRIPTION"><img src="data:image/webp;base64,..." width="600" height="800" alt="DESCRIPTION" style="object-position:50% 50%"></button>
</div>
```

## Thumbnail

`thumb.jpg` is a flat cartoon of the finished dish, not a photo. It is 180 × 180 and about 5 KB. Draw the dish large and centered, with simple shapes, no outlines and a darker shade down the right side.

Each has its own pale background. Used so far: peach (chicken soup), yellow (onion soup), lavender (paprikás), green (bolognese), rose (meatballs) and blue (popovers).

If you replace a thumbnail later, follow the note at the top of `site.js` so that browsers load the new one.

## Footer

- **Charles's own recipes:** `© YEAR Charles Lesburg. MIT License`, linked to a `LICENSE.txt` in the same folder with the same year.
- **Recipes from somewhere else:** credit the source instead, with a link if there is one, with no copyright line and no `LICENSE.txt`. Start with "From", or "Adapted from" if Charles has changed it. Write the steps in your own words.

The copyright line goes on recipes only, not on the home page or the recipes list.

## Entry in recipes.js

```js
{
 "folder": "french-onion-soup",
 "name": "French onion soup",
 "about": "Topped with toast and melted Gruyère",
 "text": [
  "1 stick unsalted butter (8 tbsp)",
  "Soften, covered, 10 min",
  "Add the onions and 2 teaspoons kosher salt to the pot and stir to mix."
 ]
}
```

`text` is what the search box looks through, and a matching line is shown in the results. Copy it from the page, one line each:

- every ingredient, with its small text in parentheses
- the "You'll also need" line
- every step heading, with its time after a comma
- every sentence in the steps

Add other names or spellings people might search for as a last line ("Also spelled matzo ball, matzah ball or matzoh ball"). When you change a recipe's wording, change it here too and raise the `?v=` number again.
