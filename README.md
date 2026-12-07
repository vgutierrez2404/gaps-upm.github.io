# GAPS website

Website for the Signal Processing Applications Group (GAPS) at Universidad Politécnica de Madrid. Built with Astro.

## Local development

Requires Node.js 22.22.0 or later.

```sh
npm ci
npm run dev
```

Create the production site with `npm run build` (output: `dist/`) and preview it with `npm run preview`.

## Project structure

- Routes, shared layouts, and components are in `src/pages/`, `src/layouts/`, and `src/components/`.
- People, research pages, talks, and legal copy are Astro content collections defined in `src/content.config.ts`.
- Group settings and structured records are in `src/data/`. Astro bundles styles and browser scripts from `src/styles/` and `src/scripts/`.
- `src/assets/` holds source images that Astro processes. `public/` holds fixed-URL images, posters, PDFs, fonts, the talk map, and the standalone Creative Signals course.

## Editing site content

| Content | Edit |
| --- | --- |
| Site identity, homepage introduction, social links, and director | `src/data/site.yml` |
| Header navigation | `src/data/navigation.yml` |
| News archive and latest five homepage items | `src/data/news.yml` |
| People and directory settings | One Markdown file per person in `src/content/people/` |
| Research-line pages | `src/content/research/<slug>.md` |
| Publications, author identities, and topics | `src/data/publications.yml`, `src/data/publication_authors.yml`, and `src/data/research_topics.yml` |
| Featured papers and poster gallery | `src/data/home_publications.yml` and `src/data/posters.yml` |
| Projects, teaching, and open positions | `src/data/projects.yml`, `src/data/teaching.yml`, and `src/data/positions.yml` |
| Filling the Gaps | `src/data/activities.yml`, served at `/filling-the-gaps/` and linked from the `/activities/` alias |
| Legal notice and optional talks | `src/content/pages/terms.md` and `src/content/talks/` |

### People and shared IDs

Use one profile for the biography, contact details, portrait, and directory placement. The filename supplies the profile slug unless `person_slug` is set. Use `group` to place the profile in the directory, optional `order` to rank it within that group, and `listed: false` to keep its direct URL while omitting its directory card. The director identified by `director_slug` appears first in their group, followed by ordered profiles and then alphabetical profiles. Use `research_keywords` for the interests shown above the biography.

Keep profile slugs stable. Projects use them in `professor`, courses in `instructors`, and activities in `profile_url` such as `/people/<slug>/`. Map publication author keys to profiles with `profile_slug` in `publication_authors.yml`. A profile's `author_key` matches `authors_tags` on publication entries. Carousel and poster records refer to the publication's stable `id` through `publication_id`.

### News and activities

Add a quoted `YYYY-MM-DD` date and Markdown `content` to a news item. Use an optional `label` and `linkedin.url` for the original post. The News page shows the whole archive newest first. The homepage shows five.

Filling the Gaps entries live in `sessions` and use quoted `YYYY-MM-DD` dates. The site groups entries into academic years from September through August. When using an optimized GAPS portrait for an activity, put its source path in `image`.

### Research pages and images

Add a Markdown file in `src/content/research/` using a unique filename. Astro generates a route from that filename, and the frontmatter `title` supplies the main heading and browser title. Use `src/assets/research/` for illustrations and `src/assets/people/` for portraits. For a profile portrait, set `photo` to a source path such as `/src/assets/people/example.jpg`. Set `illustration.src` relative to the research Markdown file and provide `illustration.alt`, or use a relative Markdown image link in the body.

Logos and legacy fixed-URL images live in `public/images/`. Keep original posters, thumbnails, and PDFs in `public/assets/posters/` and reference them with `/assets/posters/...` URLs. The poster viewer uses the linked publication for citations and resource links. If you have the local maintenance tools, run `node scripts/generate_poster_thumbnails.mjs` to regenerate gallery previews.

## Reviewing new Scholar publications

The optional maintenance tools live in the local root `scripts/` folder, which is excluded from Git. If you have those tools, use the Scholar importer to collect proposals separately from the reviewed website catalogue.

```sh
python3 scripts/update_publications_from_scholar.py --year 2026
```

Review `reviews/scholar-2026.md`, organised by researcher, and update the matching records in `reviews/scholar-2026.json`:

- Keep `status: "pending"` if uncertain.
- Set `status: "rejected"` for a namesake, unwanted record, or existing work under a different title. Rejections persist across later collections.
- Set `status: "approved"` after checking the article. This also accepts `candidate_author_tags`. Optionally set `confirmed_author_tags` to override or complete them with keys from `src/data/publication_authors.yml`, for example `["camara", "blanco"]`.
- Correct a candidate's title, authors, venue, or URL if needed. Scholar can truncate author lists, so check the source before approving.

Preview and then import approved records:

```sh
python3 scripts/update_publications_from_scholar.py --year 2026 --apply --dry-run
python3 scripts/update_publications_from_scholar.py --year 2026 --apply
```

Collection does not edit `src/data/publications.yml`. Import adds approved entries from the requested year, preserves existing records, validates YAML, creates a `.bak`, and marks approvals as `imported`; repeating the import does not add them again. Review files are outside the website's content directories.

Use `--author "Mateo"` to collect only one researcher; decisions for other researchers remain saved. Collection failures are listed separately from results, and similar titles are flagged for review rather than discarded automatically. The importer does not yet resolve DOI identifiers or verify authorship automatically.

## Publication research map

`src/data/research_topics.yml` defines topic labels, colours, and title-matching patterns. These are initial suggestions, not a reviewed classification or citation network. Papers connect to topic nodes; dot size does not represent citations or impact.

To override suggestions for a paper in `src/data/publications.yml`, add an explicit topic list. The first topic determines its map cluster; other topics add connections and search filters:

```yaml
topics: [vision, ml]
```

Use only topic IDs defined in `research_topics.yml`. Unknown or empty explicit lists fail the build. Topic and year filters and text search are shared by the map and the publication list; existing publication links open the list and expand the relevant year.

The 2026 papers have individually assigned `topics` and `research` metadata. See `reviews/publication-topics-2026.md` for classification criteria, sources, and open questions. `research.area` is a broad topic ID; `tasks` and `methods` are readable English labels (reuse existing spellings). `basis` records whether the classification used an abstract, only a title, or needs a source. `source` and `note` preserve editorial reasoning. Unverified methods stay empty. Area, tasks, and methods appear in the selected-paper panel and are searchable; older papers still use the initial title rules.

## Contributions

Make changes on a feature branch and open a pull request for review.
