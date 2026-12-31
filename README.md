# Bright Start Foundation Centre

Admissions landing page for Bright Start Foundation Centre, Ahmedabad (2027–28).

- `index.html`: the landing page
- `thank-you.html`: shown after an enquiry is sent
- `images/`: photos and logo from brightstart.in, except the three stock photos below
- `google-sheet-script.gs`: script that saves enquiries to a Google Sheet
- Deployed on Vercel as a static site (no build step)

## Enquiry form

Both forms save to the Google Sheet "Bright Start Foundation Centre - Website Leads" through the link in `SHEET_URL` in `index.html`.
The Sheet's code is in `google-sheet-script.gs`. After changing it, use Deploy > Manage deployments > Edit > New version, so the link stays the same.

## Waiting for the school

- Awards section: verified awards and logos
- Parent testimonials section: 3 to 4 real parent videos
- Programme-wise fees

## Stock photos (free licence, not Bright Start children)

Replace these with the school's own photos when available.

- `why-beyond-letters…webp`: https://www.pexels.com/photo/girl-in-red-hat-painting-20263901/
- `why-independence…webp`: https://www.pexels.com/photo/young-child-at-montessori-school-desk-31864418/
- `why-next-step…webp`: https://unsplash.com/photos/young-girl-with-backpack-walking-on-sandy-ground-mTyxMjTiTko
