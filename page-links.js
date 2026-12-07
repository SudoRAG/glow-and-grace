const legacyPhotoCollections = {bridal:'bridal-makeup', makeup:'party-makeup', hair:'hair-style', nails:'nails'};

function photosForCollection(collection) {
  return galleryPhotos.filter(photo => photo.collection === collection);
}

function photoCards(photos, sizes) {
  return photos.map((photo, index) =>
    '<a class="gallery-photo"' + (photo.anchor ? ' id="' + photo.anchor + '"' : '') +
    ' data-gallery-index="' + index + '" href="' + photo.full + '" aria-label="View ' + esc(photo.title) + '">' +
    '<div class="ph"><img src="' + photo.small + '" srcset="' + photo.small + ' 320w, ' +
    photo.medium + ' 640w" sizes="' + sizes + '" alt="' + esc(photo.alt) +
    '" loading="lazy" decoding="async"></div><span>' + esc(photo.title) + '</span></a>'
  ).join('');
}

function photoViewer() {
  return '<dialog id="gallery-viewer" aria-labelledby="gallery-caption"><header>' +
    '<h2 id="gallery-caption"></h2><button class="ib" type="button" data-viewer="close" aria-label="Close photo" autofocus>×</button></header>' +
    '<img alt=""><div class="gallery-controls"><button type="button" class="btn o" data-viewer="previous">Previous</button>' +
    '<span class="nt" role="status"></span><button type="button" class="btn o" data-viewer="next">Next</button></div></dialog>';
}

function galleryPage() {
  const photos = photosForCollection('salon');
  return crumbs([['Home', '#/'], ['Inside the salon']]) +
    '<div class="w ph1"><h1>Inside the salon</h1><p>Take a look around our studio in Gulgasht Colony, Multan.</p></div>' +
    '<section class="sec salon-tour" id="salon-gallery" data-scroll-section="Salon photos"><div class="w" data-photo-collection="salon">' +
    '<div class="tour-grid">' + photoCards(photos, '(max-width:620px) 92vw, (max-width:900px) 46vw, 32vw') + '</div>' +
    '<div class="tour-actions"><a class="btn" href="#/contact#salon-location">Get directions</a>' +
    '<a class="btn o" href="#/collections/all">Explore services</a></div>' + photoViewer() + '</div></section>';
}

function displayPhoto(viewer, index) {
  const photos = photosForCollection(viewer.closest('[data-photo-collection]').dataset.photoCollection);
  const position = (index + photos.length) % photos.length;
  const photo = photos[position];
  viewer.dataset.position = String(position);
  viewer.querySelector('h2').textContent = photo.title;
  const image = viewer.querySelector('img');
  image.alt = photo.alt;
  image.src = photo.full;
  viewer.querySelector('[role="status"]').textContent = (position + 1) + ' of ' + photos.length;
  viewer.querySelector('.gallery-controls').hidden = photos.length < 2;
  if (!viewer.open) viewer.showModal();
}

document.addEventListener('click', event => {
  const card = event.target.closest('[data-gallery-index]');
  if (card && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    displayPhoto(card.closest('[data-photo-collection]').querySelector('dialog'), Number(card.dataset.galleryIndex));
  }
  const control = event.target.closest('[data-viewer]');
  if (control) {
    const viewer = control.closest('dialog');
    if (control.dataset.viewer === 'close') viewer.close();
    else displayPhoto(viewer, Number(viewer.dataset.position) + (control.dataset.viewer === 'next' ? 1 : -1));
  }
});
document.addEventListener('keydown', event => {
  const viewer = document.querySelector('#gallery-viewer[open]');
  if (!viewer) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    displayPhoto(viewer, Number(viewer.dataset.position) + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const drawer = document.getElementById('dMB');
  drawer.insertAdjacentHTML('beforeend','<a class="ml" href="#/gallery" data-x>Inside the salon</a><a class="ml" href="#/contact#cF" data-x>Appointment</a>');
});

// Use the matching backup from the attachment's own LOCAL map if a remote request fails.
document.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || typeof REMOTE === 'undefined') return;
  const key = Object.keys(REMOTE).find(key => REMOTE[key] === image.src);
  if (!key || !LOCAL[key]) return;
  event.stopImmediatePropagation();
  image.src = LOCAL[key];
  image.style.removeProperty('display');
}, true);
