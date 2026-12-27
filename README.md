[THIRD_PARTY_LICENSES.md](https://github.com/user-attachments/files/36879900/THIRD_PARTY_LICENSES.md)

[README.md](https://github.com/user-attachments/files/36879902/README.md)# WhereTo

A front-end prototype of a budget travel planner for university students. Spin a 3D globe, pick a destination and step through a sample trip.

<!-- Add a screenshot: save it as images/screenshot.png, then remove these comment markers.
![WhereTo globe](images/screenshot.png)
-->

## Features

- Interactive 3D globe you can drag, zoom and pause (button or space bar)
- Destination markers that follow the globe as it turns and hide when they reach the far side
- Pop-up screens for each destination, covering highlights, sample flights and a sample booking
- FAQ page with search

## Built with

JavaScript, HTML, CSS and [Three.js](https://threejs.org/)

## Run it locally

The site uses JavaScript modules, so open it through a local server rather than by double-clicking the file.

```bash
git clone https://github.com/flynnmartschinke/WhereTo.git
cd WhereTo
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. You need an internet connection, because Three.js loads from a CDN.

## Current limits

- There are two destinations: Phuket and Panjin.
- Flights, prices and bookings are sample content. Nothing is really booked.

## Next steps

- Load destinations from a JSON file instead of writing them into the page
- Move the globe setup, currently repeated on each page, into one shared module
- Add more destinations and a budget filter

## Credits

The globe, atmosphere glow and starfield are based on [Create the Earth with THREE.js](https://www.youtube.com/watch?v=FntV9iEJ0tU) by Robot Bobby (Bobby Roe). The [source code](https://github.com/bobbyroe/threejs-earth) is used under the MIT License. See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

The tutorial credits [Planet Pixel Emporium](https://planetpixelemporium.com/earth.html) for its Earth texture maps.

I added the destination markers, pop-up screens, pause control, FAQ search and the other pages.
