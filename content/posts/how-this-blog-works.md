+++
title = "How this blog works"
date = 2026-12-02
description = "Markdown files, one Zola build, and nginx on a Raspberry Pi."
draft = true # describes the Raspberry Pi setup; publish it once the Pi is serving the site
[taxonomies]
tags = ["zola", "raspberry-pi"]
+++

Every page here is a plain file sitting on a Raspberry Pi. There is no database and nothing to run when you load a page, which suits a small computer well.

## From Markdown to a page

Posts are Markdown files in a folder. [Zola](https://www.getzola.org/) turns them into HTML on a laptop, so the Pi never has to build anything:

```bash
zola serve    # preview while writing
./deploy.sh   # build, then copy to the Pi
```

The deploy script uses `rsync`, so only the files that changed go over the network.

## Serving it

On the Pi, nginx hands out the files. This is the part that matters:

```nginx
server {
    listen 80 default_server;
    root /var/www/blog;

    location / {
        try_files $uri $uri/ =404;
    }
}
```
