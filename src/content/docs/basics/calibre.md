---
title: Adding new books with Calibre
description: How I add books using Calibre and what I set as metadata for a book/what my system is there.
---

To add new ebooks to the Kobo I am utilizing a free piece of software called [Calibre](https://calibre-ebook.com/).

Calibre allows to maintain your library of ebooks on your computer, change metadata (like titles, authors, descriptions, custom tags or book covers) and send them to your E-Reader of choice.

To work with Kobo devices a Calibre Plugin called "Kobo Touch" by David Forrester is required. It should be enabled by default. If you want to check if it is you can find it under `Preferences` > `Plugins` and then search for Kobo.

## Adding Books to Calibre

To add an ebook to calibre simply take the file (.pdf, .epub etc.) and drag it into Calibre or add it via the `Add Books` button.

Upon that the books should be shown in your library in Calibre. Right clicking on an entry you now have a bunch of options to add these eBooks.

### Edit Metadata

One of these options is `Edit Metadata`; the following setup is my opinionated one, feel free to do whatever you want to here.

| Field       | Value Description                                                                                               | Example                                            |
| ----------- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Title       | The Title as it is                                                                                              | Project Hail Mary                                  |
| Title sort  | The Title as it is, but the first word at the end, seperated by a comma                                         | Hail Mary, Project                                 |
| Author(s)   | Author(s) as they are, comma seperated if multiple                                                              | Andy Weir                                          |
| Author Sort | Author(s) as they are but the frst name at the end, seperated by a comma                                        | Weir, Andy                                         |
| Rating      | set to `Not rated`                                                                                              | /                                                  |
| Tags        | use "first level" genres only, search online for them, for educational books at these values as German ones too | Science Fiction / Software Engineering, Informatik |
| Ids         | clear                                                                                                           | /                                                  |
| Date        | set `Undefined`                                                                                                 | /                                                  |
| Published   | set `Undefined`                                                                                                 | /                                                  |
| Publisher   | clear                                                                                                           | /                                                  |
| Languages   | add languages in English                                                                                        | German                                             |
| Comments    | clear                                                                                                           | /                                                  |

### Moving Books to the Kobo

While there is an option to send books wirelessly to your Kobo, I did not try that out so far and instead did it the old fashioned way: via USB.

For that make sure Calibre is running, then connect your Kobo to the computer via USB. Press `Share` on your Kobo once it asks if you want to Share your storage via USB.

A new button appears in Calibre called `Device` clicking onto that shows all files in your library with a checkmark right next to them for files that also are on your Kobo.

Before sending books to the device, I once set a destination directory where sent books should go to on the Kobo. For that navigate to the Kobo Touch plugin as described earlier, press
`Customize plugin` and in `Save template` enter whereever on your Kobo you want books saved. I chose `koreader-books/{title} - {authors}` meaning all my books go in a folder called "koreader-books" 
with the filename made up of "Project Hail Mary - Andy Weir" to follow the metadata example above.

To now upload documents, simply right click on them and choose `Send to device` > `Send to main memory`. After a short time books are uploaded to your Kobo. Now eject safely and you're done!

### Troubleshooting
> "I dont see books but folders of authors"
- change Author names from "Bar, Foo" to "Foo Bar"
- deactivate the creation of subdirs in calibre and change template [reddit](https://www.reddit.com/r/Calibre/comments/10y17qz/disabling_subfolders_on_my_ereader/)
	- my save-template: `koreader-books/{title} - {authors}`, koreader-books being a dir I created in the root of my kobo for all, well, koreader books
- also go onto device -> configure this device -> File formats -> Save template and use the same template there
	> to be honest I have no idea why the first thing was suggested, I just did it.

> "calibre uploads my xyz.epub as xyz.kepub.epub, why :("
- thats because of Calibres Kobo-driver, turning epubs into kepubs (which is Kobos own format); .kepub.epub is the correct file extension
- if you don't want that because you only use KoReader (which works with .epub) do: Prefereences -> look for "Kobo Touch" -> Customize Plugin -> Collections, covers & uploads -> Use Kobo viewer for EPUB Books (take tick away)
- you could leave it as is though if it isnt causing you trouble, KoReader can use kepub.epub files too
- [!] don't change it if you want to see your books that you put in different folders!

> "my books don't show up in the device library once I ejected the kobo and put it back on; it did during upload though"
- if you ignored the warning from the kepub.epub issue: keep .kepub.epub and utilize kobo indexing
- if you did and it still didn't work, get back to Nickel (out of KoReader to the usual Kobo interface), plug the Kobo into your pc, eject it again - Kobo should now have indexed the books themselfs and show them in their library, from that on out they should be available in the device library in calibre too

> how to sort books?
- option 1: use [collections](https://www.youtube.com/watch?v=pMXcwMzu0aw), then in bookshelf activate the chip for tags -> collections are tags
- option 2: use tags in calibre (Science Ficton, Fantasy or Meta: Comic, Novel) and use those for filtering
- if you don't use the bookshelf addon collections are probably the best option (I have not dove deep into the features of the base koreader library though)
- *I employ a combination of both, mainly use calibre tags for genres and collections for categorizations novels, nonfiction, comic*
