+++
title = "Markdown examples"
date = 2026-12-01
description = "A draft to copy from. Drafts only show up with zola serve --drafts."
draft = true
[taxonomies]
tags = ["zola"]
+++

## Text

Write **bold**, *italic*, `inline code`, and [links](https://www.getzola.org/). Link to another post by its file: [how this blog works](@/posts/how-this-blog-works.md).

> Block quotes look like this.

- A list item
- Another one

## Code

```rust
fn main() {
    let pins: Vec<u8> = (1..=40).collect();
    println!("{} pins, starting at {}", pins.len(), pins[0]);
}
```

## Tables

| Pin | Purpose |
| --- | ------- |
| 1   | 3.3 V   |
| 6   | Ground  |

## Template syntax

Zola evaluates double curly braces in posts, even inside code blocks. Wrap them in a raw block to show them as written:

{% raw %}
```jinja
<h1>{{ page.title }}</h1>
```
{% endraw %}
