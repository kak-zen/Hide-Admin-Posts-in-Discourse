# Hide Posts from Users (Discourse Userscript)

Hide posts from specific users or admins on Discourse-based forums. This helps keep threads readable by removing unwanted content from selected usernames.

---

## Features

* Hide posts from one or multiple users or admins
* Works with dynamically loaded content

---

## Installation

### Option 1 — Manual (recommended)

1. Install a userscript manager:

   * [Tampermonkey](https://www.tampermonkey.net/)
   * [Violentmonkey](https://violentmonkey.github.io/)
   * [Via Browser](https://viayoo.com/en/)

2. Open the userscript manager

3. Create a new script

4. Paste the script code

5. Save

---

### Option 2 — Download as file

[Hide Posts](https://github.com/kak-zen/Hide-Posts-in-Discourse/blob/40aeae0545ba6f29472fb9f9c29672b51e90821e/hide-posts.user.js)

[TechEnclave](https://github.com/kak-zen/Hide-Posts-in-Discourse/blob/40aeae0545ba6f29472fb9f9c29672b51e90821e/_examples/techenclave.user.js)

1. Right click on the Link above and select "Save As"
2. Save the file as:

   ```
   hide-posts.user.js
   ```
3. Open or drag the file into your Userscript Manager

---

## Configuration

Edit the following values in the script:

```js
const TARGET_USERNAMES = [
  'User1',
  'User2'
];

const TARGET_SITE = 'websiteurl'; #example: techenclave.com  
```

---

If you see an "Invalid script" error:

* Make sure you downloaded the raw script, not the webpage
* The file should begin with:

  ```js
  // ==UserScript==
  ```

---
