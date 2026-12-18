# Exquisite Rest Place: marketing website (static)

No database, no admin, no PHP needed. It is plain HTML, CSS and JavaScript.

## View it on your PC
Easiest: double-click `index.html`.
Or from this folder in Command Prompt:  C:\xampp\php\php.exe -S localhost:8000   then open http://localhost:8000
(Fonts load from Google Fonts, so you need internet to see the proper fonts.)

## Go live
Upload everything in this folder to your hosting (public_html). Then, once you know your domain, run once:
    php set-domain.php https://www.yourdomain.co.ke
This fixes the web address in the SEO tags, sitemap.xml and robots.txt. (No PHP? Open each .html file, sitemap.xml and robots.txt
in a text editor and replace https://www.example.com with your domain.)
After going live: create a Google Business Profile for Exquisite Rest Place and submit sitemap.xml in Google Search Console.

## Publishing guest reviews
Guests use the "Leave a review" form on the home page. It opens WhatsApp to your number with their review and permission.
To publish one, copy it into `assets/js/reviews.js` (instructions and an example are inside that file) and upload the file.
The reviews section stays empty-looking until you add the first one.

## Things to update later
- Photos: replace files in assets/img/ keeping the same names. placeholder-*.jpg are the "Photo coming soon" tiles
  (kitchen, bathroom, exterior, two-bedroom). Use landscape JPGs around 1200x800, under 300 KB each.
- Landmark / directions: add once confirmed (home page "Location" section, and the FAQ "Where is ... located").
- Phone, email, WhatsApp: search and replace in the .html files (0797 467 069, +254797467069, 254797467069, bnbembu@gmail.com).
- Social links: add to the footer of each page once the business has pages.

## Pages
index.html, studio-apartments-embu.html, one-bedroom-accommodation-embu.html, two-bedroom-accommodation-embu.html, stay-in-embu-guide.html
