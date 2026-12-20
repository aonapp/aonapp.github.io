# A.ON GitHub Pages redirect

https://aonapp.github.io forwards visitors to https://aonx.nekoweb.org.
The redirect preserves the path, query parameters and fragment. The fragment
carries the invitation data on links such as `/join/#…`.

GitHub Pages publishes the root of `main` directly. The `.nojekyll` marker
enables static hosting with no build step or dependencies. The main routes
have their own pages. GitHub Pages serves `404.html` for other paths, and
its redirect still uses the original URL. These are browser redirects.
Each page also offers a manual link that works when JavaScript is disabled.

## License

The site source is licensed under [BSD-2-Clause-Patent](LICENSE).
Copyright (c) 2026, neverantes.
