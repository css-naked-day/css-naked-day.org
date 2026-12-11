# CSS Naked Day

[**April 9 is CSS Naked Day**](https://css-naked-day.org/): Show off your semantic `<body>`!

If you’re participating, add or update a [file in the participants directory](https://github.com/css-naked-day/css-naked-day.org/tree/main/_src/_data/participants)!

If you have participated and are not listed, add yourself via a pull request and provide us with some context. A link to [an Internet Archive URL documenting your participation](https://web.archive.org/) would be ideal, but you can also point to articles or online mentions of your participation.

## Data structure

We’re working with _one file per website owner_, with your websites and participating years in the same file. This allows adding years or websites as they come.

To structure data, we’re using [Toml configuration files](https://toml.io/). Here are examples of configurations:

### Bare minimum

Without a display name, a single website is listed by its domain (or its `title`, if set). The following will show as “_[example.com](https://example.com/)_”:

```toml
[[websites]]
url = "https://example.com/"
years = [ 2006, 2026 ]
```

### With a display name

We recommend setting a display name if you have multiple websites, as the name of your file is used otherwise.

The following will show as “_[Naked Days Corp](https://css-naked-day.org/)_”:

```toml
display = "Naked Days Corp"

[[websites]]
url = "https://css-naked-day.org/"
years = [ 2006, 2010 ]
```

### With a display name and one website

If you add `homeURL = false` to a website, the URL will not apply to your _display_ name.

The following will show as “_Naked Days Corp: [css-naked-day.org](https://css-naked-day.org/)_” instead of “_[Naked Days Corp](https://css-naked-day.org/)_”.

```toml
display = "Naked Days Corp"

[[websites]]
url = "https://css-naked-day.org/"
homeURL = false
years = [ 2006, 2010 ]
```

### With multiple websites

The following will show as:

* “_[Naked Days Corp](https://css-naked-day.org/)_” in 2006,
* “_Naked Days Corp: [CSS Naked Day](https://css-naked-day.org/), [JS Naked Day](https://js-naked-day.org/)_” in 2008,
* “_[Naked Days Corp](https://js-naked-day.org/)_” in 2010:

```toml
display = "Naked Days Corp"

[[websites]]
url = "https://css-naked-day.org/"
title = "CSS Naked Day"
years = [ 2006, 2008 ]

[[websites]]
url = "https://js-naked-day.org/"
title = "JS Naked Day"
years = [ 2008, 2010 ]
```

Adding `homeURL = true` on a website will only merge this one with your _display_ name.

The following will show as:

* “_[Naked Days Corp](https://css-naked-day.org/)_” in 2006,
* “_Naked Days Corp: [CSS Naked Day](https://css-naked-day.org/), [JS Naked Day](https://js-naked-day.org/)_” in 2008,
* “_Naked Days Corp: [JS Naked Day](https://js-naked-day.org/)_” in 2010:

```toml
display = "Naked Days Corp"

[[websites]]
url = "https://css-naked-day.org/"
homeURL = true
title = "CSS Naked Day"
years = [ 2006, 2008 ]

[[websites]]
url = "https://js-naked-day.org/"
title = "JS Naked Day"
years = [ 2008, 2010 ]
```

### Advanced formatting

By default, more than one entry will be listed as “_`display`: [website1](https://example.com/), [website2](https://example.com/), [website3](https://example.com/)_”.

[Tom Hazledine’s config file](https://github.com/css-naked-day/css-naked-day.org/blob/430c7d632bddd5d4fb1a17799ac5fc45cee49fab/_src/_data/participants/tom-hazledine.toml#L14-L16) is a good example of free-format participation: His entry appears as “_Tom Hazledine: [tomhazledine.com](https://tomhazledine.com/) (some of which is [always naked](https://tomhazledine.com/css-naked-day/))_”

---

### More than complete

If you like, include information about your external accounts (profiles)—we may eventually use this to feature these links on the website:

```toml
display = "Joan Elisabeth Lowther Murray" # [optional]
email = "joan@example.com" # [optional]

# Websites

[[websites]]
url = "https://css-naked-day.org/"
title = "CSS Naked Day"
years = [ 2006, 2010 ]

[[websites]]
url = "https://js-naked-day.org/"
title = "JS Naked Day"
years = [ 2010 ]

# Accounts [optional]

[[accounts]]
type = "Mastodon"
url = "https://mas.to.don/@jelm"

[[accounts]]
type = "GitHub"
url = "https://github.com/jelm.github"
```

## Development

The site is built using [Eleventy](https://www.11ty.dev/) and [npm](https://www.npmjs.com/).

### Build website

```bash
npm run build
```

### Host a local web-server and watch files (development mode)

```bash
npm run dev
```
