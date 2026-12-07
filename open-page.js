// Keep direct filenames usable while the original reference owns navigation and state.
(() => {
  let route = document.currentScript.dataset.route;
  const query = new URLSearchParams(location.search);
  let anchor = location.hash.slice(1);
  if (route === 'collections/all' && query.has('category')) {
    const groups = {'Bridal Packages':'bridal-makeup','Hair Care':'hair-care','Skin Care':'regular-facials','Makeup':'party-makeup','Nail Care':'nails','Body & Wellness':'body-spa','Waxing':'wax-threading'};
    const category = groups[query.get('category')];
    if (category) route = 'collections/' + category;
    query.delete('category');
    anchor = '';
  }
  if (route === 'gallery' && ['bridal','makeup','hair','nails'].includes(anchor)) {
    query.set('category',anchor);
    anchor = '';
  }
  if (route === 'contact' && (location.pathname.endsWith('/appointment.html') || anchor === 'enquiry')) anchor = 'cF';
  const suffix = query.toString();
  location.replace('index.html#/' + route + (anchor ? '#' + anchor : '') + (suffix ? '?' + suffix : ''));
})();
