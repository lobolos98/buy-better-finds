// MeoWant product shortlist. Product names, product URLs, and imagery are sourced from the retailer's live US storefront.
// Awin deep links use publisher 3119041 and advertiser 55213.
export const meowantAffiliate = (url) =>
  'https://www.awin1.com/cread.php?awinmid=55213&awinaffid=3119041&ued=' + encodeURIComponent(url);

export const meowantProducts = [
  {
    slug: 'meowant-sc10-open-top-self-cleaning-litter-box',
    name: 'Meowant Open-Top Self-Cleaning Cat Litter Box – MW-SC10',
    category: 'Self-Cleaning Litter Boxes',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/SC10_7333ba40-1a02-4439-a863-490ad7e1f0de.jpg?v=1796627589&width=1946',
    alt: 'Meowant MW-SC10 open-top self-cleaning cat litter box',
    description: 'An open-top automatic litter box with a spacious 72L litter area, app controls and an 11.9L waste drawer.',
    bestFor: 'Cats that prefer an open litter area and households that want app-connected cleaning.',
    watch: 'Measure the available floor space and check the entry height, cat size guidance and cleaning instructions.',
    url: 'https://meowant.com/products/meowant-self-cleaning-cat-litter-box-mw-sc10'
  },
  {
    slug: 'meowant-sc09-self-cleaning-litter-box',
    name: 'Meowant Self-Cleaning Cat Litter Box – MW-SC09',
    category: 'Self-Cleaning Litter Boxes',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/106L-Extra-Large-Space_cbe4daa2-eb9f-4d62-a193-00abf6ee1549.jpg?v=1793862543&width=1946',
    alt: 'Meowant MW-SC09 extra-large self-cleaning cat litter box',
    description: 'An enclosed automatic litter box with a large interior and low-entry design, positioned for larger cats and multi-cat homes.',
    bestFor: 'Cat owners comparing enclosed designs and larger interior capacity.',
    watch: 'Confirm your cat is comfortable with an enclosed litter area and compare the unit dimensions with your room.',
    url: 'https://meowant.com/products/meowant-self-cleaning-cat-litter-box-mw-sc09'
  },
  {
    slug: 'meowant-sc02-self-cleaning-litter-box',
    name: 'Meowant Self-Cleaning Cat Litter Box – MW-SC02',
    category: 'Self-Cleaning Litter Boxes',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/SC02_36c7ba07-8dbd-46bf-9df4-7edfd0c14a82.jpg?v=1796629152&width=416',
    alt: 'Meowant MW-SC02 self-cleaning cat litter box',
    description: 'A smart litter box with a 75L stated toilet space, app-based activity monitoring and automatic cleaning.',
    bestFor: 'Households comparing a connected automatic litter box for everyday cat care.',
    watch: 'Check the supported cat weight, litter compatibility, footprint and routine maintenance before choosing.',
    url: 'https://meowant.com/products/meowant-self-cleaning-cat-litter-box-mw-sc02'
  },
  {
    slug: 'meowant-sc01-self-cleaning-litter-box',
    name: 'Meowant Self-Cleaning Cat Litter Box – MW-SC01',
    category: 'Self-Cleaning Litter Boxes',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/SC01_16898060-5972-491a-a663-8e043259e01a.jpg?v=1796629237&width=1946',
    alt: 'Meowant MW-SC01 self-cleaning cat litter box',
    description: 'An app-connected self-cleaning litter box with an enclosed rotating design and waste drawer.',
    bestFor: 'Cat owners comparing MeoWant’s enclosed automatic litter box models.',
    watch: 'Compare the SC01 with newer models for interior capacity, waste-bin size, entry and current replacement accessories.',
    url: 'https://meowant.com/products/self-cleaning-cat-litter-box'
  },
  {
    slug: 'meowant-sc11-open-top-litter-box-with-step',
    name: 'Meowant Open-Top Self-Cleaning Cat Litter Box with Step – MW-SC11',
    category: 'Self-Cleaning Litter Boxes',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/ef48e92df584ade6249fd0e210a6eb3b.png?v=1793183997&width=1946',
    alt: 'Meowant MW-SC11 open-top self-cleaning litter box with entry step',
    description: 'An open-top self-cleaning litter box with an integrated step designed to make entry easier.',
    bestFor: 'Owners comparing an open-top design with a built-in step.',
    watch: 'Check the step and entrance dimensions against your cat’s mobility and the space available.',
    url: 'https://meowant.com/products/meowant-open-top-self-cleaning-cat-litter-box-with-step-mw-sc11'
  },
  {
    slug: 'meowant-df03-water-fountain',
    name: 'Meowant Sensor-Mode Clean & Waste Water Separation Fountain – DF03',
    category: 'Water Fountains',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/DF03.png?v=1789461996&width=1946',
    alt: 'Meowant DF03 pet water fountain with separate clean and wastewater chambers',
    description: 'A pet water fountain designed to keep the clean-water supply separate from collected wastewater, with sensor and timed refresh modes.',
    bestFor: 'Cat owners looking for a fountain with separate water chambers and sensor operation.',
    watch: 'Review cleaning steps, power or battery requirements and the exact refresh modes for the current model.',
    url: 'https://meowant.com/products/meowant-sensor-mode-clean-waste-water-separation-fountain-df03'
  },
  {
    slug: 'meowant-pf06-wet-food-feeder',
    name: 'Meowant Automatic Wet Food Cat Feeder – MW-PF06',
    category: 'Automatic Feeders',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/PF06_89d442f9-f2cf-45ec-b94e-61f59e849de4.jpg?v=1796628880&width=1946',
    alt: 'Meowant MW-PF06 automatic wet food cat feeder',
    description: 'A scheduled wet-food feeder with active cooling and pre-meal warming features described by the retailer.',
    bestFor: 'Cat owners comparing timed wet-food feeding and temperature-management features.',
    watch: 'Check meal capacity, cooling and warming schedules, cleaning requirements and power needs.',
    url: 'https://meowant.com/products/meowant-automatic-wet-food-cat-feeder-mw-pf06'
  },
  {
    slug: 'meowant-wr01-gps-dog-fence',
    name: 'Meowant GPS Wireless Dog Fence – MW-WR01',
    category: 'Dog Safety & Outdoor Gear',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/WR01_a77973d4-52a0-43ac-9fc0-c91c0a94aaf8.png?v=1793348621&width=1946',
    alt: 'Meowant MW-WR01 GPS wireless dog fence collar and remote',
    description: 'A GPS-based wireless boundary system with a collar and handheld remote for creating a virtual boundary.',
    bestFor: 'Dog owners researching a portable GPS boundary system.',
    watch: 'Read the operating-area, fit, training, charging and safety instructions carefully; a virtual fence is not a substitute for supervision.',
    url: 'https://meowant.com/products/meowant-gps-wireless-dog-fence'
  },
  {
    slug: 'meowant-litter-box-liners',
    name: 'Meowant Heavy-Duty Drawstring Litter Box Liners',
    category: 'Litter Box Accessories',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/CLB01.png?v=1773653140&width=1946',
    alt: 'Meowant heavy-duty drawstring litter box liners, 20-pack',
    description: 'A 20-pack of drawstring litter box liners listed at 46 × 32 cm.',
    bestFor: 'Owners looking for replacement liners for compatible automatic litter boxes.',
    watch: 'Check the model compatibility and dimensions before ordering.',
    url: 'https://meowant.com/products/litter-box-liners'
  },
  {
    slug: 'meowant-pet-odor-eliminator',
    name: 'Meowant Pet Odor Eliminator Gel',
    category: 'Litter Box Accessories',
    price: 'Check price',
    priceValue: 0,
    image: 'https://meowant.com/cdn/shop/files/meowant-pet-odor-eliminator-gel-3pcs-840377.jpg?v=1748571233&width=1946',
    alt: 'Meowant pet odor eliminator gel blocks for cat litter boxes',
    description: 'A gel-based odor-control accessory listed for use with compatible MeoWant litter box setups.',
    bestFor: 'Owners checking add-on odor-control options for a compatible litter box.',
    watch: 'Verify compatibility, replacement frequency and the product’s use instructions.',
    url: 'https://meowant.com/products/meowant-pet-odor-eliminator-mw-sc01'
  }
].map((product) => ({ ...product, affiliateUrl: meowantAffiliate(product.url) }));
