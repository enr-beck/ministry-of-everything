# Ministry of Everything

A cooperative party game for two people on two devices. Together you are a hopelessly overworked public office. One of you sits at the **counter** and sees who is standing there. The other sits in the **archive** and knows the rules. Neither can stamp anything correctly alone, so you have to talk. A voice chat is enough, you never need to see each other.

This is an early prototype. The game itself is in German, where it is called *Amt für Alles*.

![Left: the counter with a witch, a chicken and an incomplete form. Right: the archive with the rules for each request](docs/images/two-screens.webp)

## Playing

**<https://enr-beck.github.io/ministry-of-everything/>**

Open the link on both devices, no account needed. Opening `index.html` from a clone works too, there is no build step and no server.

1. One person takes the counter and reads the four-letter shift code to the other.
2. The other enters the code in the archive.
3. For each applicant, find the right stamp, fee and paper colour. Five cases in ten minutes, and three complaints end the shift.

For a first round, turn off the clock and the quirks on the start screen.

## What is in it

- Twelve requests in six pairs that are easy to mix up, with 36 stories. Applicants never name their request, you have to work it out
- Six kinds of applicant, each with a quirk: the vampire crumbles at sunrise, the ghost's form fades, the robot only answers yes or no, the witch curses the stamps, the dwarf needs a stool, the alien writes in its own digits
- Files with names that sound alike, such as Schmidt, Schmitt and Schmied
- Circulars that change the rules in the middle of the shift
- A fax machine that catches fire
- New fees, files, paper colours and codes in every shift

More ideas for cards and roles, and an example round, are on the [ideas page](https://enr-beck.github.io/ministry-of-everything/ideas/) (in German).

## How it works

The two devices are not connected. Both compute the same shift from the code, whose last letter is a check letter. That also means both need the same version of the page.
