# Blog

A [Zola](https://www.getzola.org/) site (0.23 or newer), built on your computer and served by nginx on a Raspberry Pi.

## Write

    zola serve --drafts

Open http://127.0.0.1:1111. Each post is a Markdown file in `content/posts/`; copy `markdown-examples.md` to start one. Remove `draft = true` to publish it.

Zola evaluates `{{ }}` and `{% %}` in posts, even inside code blocks. Wrap them in `{% raw %}` and `{% endraw %}` to show them as written.

In posts, `**bold**` shows in the accent color. Use it for the lines that matter.

## Add to the library

Copy an `[[extra.entries]]` block in `content/library.md` and fill it in. Entries are grouped by `type`, then sorted by `use`.

## Publish

Push to `main`. GitHub builds the site and puts it at https://jarad-dingman.github.io in a minute or two. Posts marked `draft = true` aren't published, but their source is visible in the repo.

## Publish to a Raspberry Pi instead

Once:

    cp .deploy.env.example .deploy.env   # then set your Pi's address
    ./deploy.sh setup                    # installs nginx on the Pi

After that, whenever you want to publish:

    ./deploy.sh

## Change things

- Name and tagline: `zola.toml`
- Colors and type: top of `static/style.css`
- Background packets: the settings at the top of `static/packets.js`
- Page layout: `templates/`
- Web server: `pi/nginx.conf`, then run `./deploy.sh setup` again
