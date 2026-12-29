# Editing Vinod’s portfolio

Make edits on the review branch while you are reviewing the site. The GitHub Pages workflow builds and publishes changes to the main branch.

## Update an activity

Open the appropriate file and use the pencil icon. Edit the title, date or description in the block for the activity. Keep the indentation and quotation marks. To add a new activity, duplicate an item in the same group.

| What to edit | File |
| --- | --- |
| Intro, research interests and featured work | [index.html](../index.html) |
| Contact details and navigation | [Shared layout](../_layouts/default.html) |
| Research areas and related papers | [Research Areas](../research/index.html) |
| Volunteering, leadership and memberships | [Community and Leadership](../leadership/index.html) |
| Entrepreneurship programs and pitches | [Entrepreneurship](../entrepreneurship/index.html) |
| Travel page and entries | [Travel](../blog/index.html) and [posts](../_posts) |
| Employment and undergraduate internships | [Work](../experience/index.html) |
| Degrees, selected coursework, courses and workshops | [Education](../experience/education/index.html) |
| Conferences and seminars | [Conferences](../experience/conferences/index.html) |
| Teaching and mentoring | [Teaching](../teaching/index.html) |
| Honors and awards | [Honors & Awards](../honors/index.html) |
| Published papers and book contributions | [Publications](../publications/index.html) |
| Resume link (two-page PDF) | [Vinod-Kumar-CV.pdf](../files/Vinod-Kumar-CV.pdf) |

Professional Experience opens on Work. Education and Conferences are sub-tabs. Honors & Awards has its own tab in the main menu. Use the Teaching page for the Dawood University roles and the MUET graduate internship. Describe technical skills where you used them in each role.

On Education, edit the `coursework` line for a degree or add an item to the `workshops` group for a course or workshop. Keep the `dates` field for the year or date range.

The Resume link downloads the current two-page CV. To update the PDF without editing any links, replace the existing file under the same name.

The homepage highlights your first-author paper, MetOx work, and leadership. To feature different work, edit the title, link, and description for the corresponding section in [index.html](../index.html).

For publications, use `authors` for the author list, `meta` for the journal and volume, and `text` for an optional finding. The site highlights “V. Kumar” in author lists and shows a copy button when a `DOI` link is present. Use a complete DOI address beginning with `https://doi.org/`.

For a photo beside an activity, add `photo` and `alt` to the entry, following the example in [Community and Leadership](../leadership/index.html). Only link to photos you can share publicly.

Each entry has its own links. Paste a full HTTPS address between the quotes. Empty values stay out of the page. A link can point to an individual post, a video, an event or an organization. Change the label when needed. The site also accepts additional platforms.

```yaml
        links:
          LinkedIn: ""
          Facebook: ""
          Instagram: ""
          YouTube: ""
          Website: ""
```

The repository and all its branches are public. Keep personal contacts, unpublished work and student material without publication permission out of the files. Hidden headings and HTML comments are still readable in the source.

The Publications file has empty headings for manuscripts under review and in preparation. The Education file also retains an empty GRE heading, and Teaching has a place for approved student testimonials. They stay hidden while marked `hidden: true` or empty. When a paper appears, add its citation to a published year group. Only add a testimonial with the student's permission to publish the wording, name and any linked media.

## Edit a research area

In [Research Areas](../research/index.html), each area has a title, keywords, bullet points and links. Put each new bullet on its own line under `points` using the same indentation. The `diagram` and `alt` fields set the illustration and its accessible description. Keep the IDs for design, conversion and storage so the links on the home page still work. If you rename an area, update its label on the [home page](../index.html) too.

## Add a travel or blog post

1. Open [the post template](New-post.md) in Code view and copy the entire file, including both lines of three dashes.
2. In [the posts folder](../_posts) choose **Add file → Create new file**. Name the file with the date and a short title, for example `2027-01-09-a-day-in-houston.md`.
3. Fill in the title, place, summary and post. Add any links you want to show. Use a past or current date.
4. Commit the file. The site lists the post by date, newest first. No menu changes are needed.

For an optional photo, upload it to the images folder and add a line such as `![A description of the photo](/images/houston.jpg)` to the post. Use short filenames without spaces.
