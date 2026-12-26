# Car shortlist

Used SUVs compared: trips, costs, faults, and photos now and at the US auction.

**Open it:** https://gilavi.github.io/car-shortlist/

## Files

- `index.html`: every car on one road, the side by side table, the car list and the trips
- `photos.html`: all the photos on one page
- `cars.js`: the cars, all 4x4. Change a price or the advice here. `call` is what the seller said on the phone, without names or phone numbers, and `fax` is what the CARFAX shows
- `photos.js` and `photos.css`: the photos. They load straight from myauto.ge and the auction sites, so there are no copies here

## Change something

Edit a file, commit and push to `main`. The page updates in a minute or two.

After a change in `cars.js` or `photos.js`, raise the number after `cars.js?v=` and `photos.js?v=` in both pages, so browsers don't mix old and new files.

A new car needs a line in `cars.js`, its photos in `photos.js`, and its ad number in `G`, `SEAT` and `FX` in `index.html`.
