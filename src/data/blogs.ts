
export type BlogPost = {
  slug: string
  title: string
  date: string
  category: string
  readTime: number
  excerpt: string
  image: string
  content: string
}

export const posts: BlogPost[] = [
  {
    slug: 'kensington-tours-named-lead-sponsor-of-the-hmcs-canada-expedition-2025',
    title: 'Kensington Named Lead Sponsor of the HMCS Canada Expedition',
    date: '2025-10-01',
    category: 'Expedition News',
    readTime: 2,
    excerpt:
      'Kensington has been announced as the lead sponsor for the HMCS Canada Expedition, supporting our work to document and preserve this historic vessel.',
    image: '/images/images.squarespace-cdn.jpg',
    content: `
      <p className="mb-6">
      We are proud to announce that <strong class="font-semibold">Kensington</strong> has joined the 
    <strong className="font-semibold">
      HMCS <em>Canada</em> Expedition 2025
    </strong> 
    as our <strong className="font-semibold">Lead Sponsor</strong>. Their generous support makes this
    groundbreaking scientific and commemorative project possible.
  </p>

  <p className="mb-8">
    The HMCS <em>Canada</em> Expedition 2025 will create the first complete
    3D photogrammetric model of <em>HMCS Canada</em> &mdash; Canada&apos;s first
    purpose-built warship &mdash; now resting in the Florida Keys National
    Marine Sanctuary (FKNMS). This mission, in collaboration with NOAA, will
    integrate marine archaeology, ecological science, and history to digitally
    preserve an important part of Canada&apos;s naval heritage, contribute to
    Canada-US maritime history/underwater archaeology, and the marine
    biological sciences of the FKNMS.
  </p>

  <h2 className="mb-5 mt-10 text-2xl font-semibold leading-tight text-[var(--color-foreground)] md:text-3xl">
    About Kensington
  </h2>

  <p className="mb-6">
    Kensington delivers the world&apos;s most personal travel experiences.
    They bring to life each client&apos;s desire to travel in a way that is
    tailored specifically for them, in the company of local private guides
    who ensure authentic, memorable journeys. The result is unique travel
    rich in experiences that last a lifetime.
  </p>

  <p className="mb-8">
    Through their social impact initiative,
    <strong className="font-semibold">Kensington Cares</strong>, they support
    meaningful projects around the world in the realms of education,
    environment, and exploration. This commitment aligns directly with the
    goals of the HMCS <em>Canada</em> Expedition 2025 &mdash; advancing
    discovery, preserving heritage, environmental protection, and fostering
    deeper connections to our shared history.
  </p>

  <h2 className="mb-5 mt-10 text-3xl font-semibold leading-tight text-[var(--color-foreground)] md:text-3xl">
    Why This Partnership Matters
  </h2>

  <p className="mb-6">
    For over 120 countries worldwide &mdash; across Tours, Cruises, Villas,
    Yachts, Jets, and Air &mdash; Kensington&apos;s experts have brought
    unmatched knowledge and insight to travel. Their support of this
    expedition underscores their broader commitment to exploration and to
    initiatives that preserve our cultural and environmental legacy.
  </p>

  <p className="mb-6">
    We are deeply grateful to Kensington Tours for their leadership and
    vision. Without their extraordinary support, this Canadian-led expedition
    would not be possible.
  </p>
    `,
  },

  {
    slug: 'honouring-the-royal-canadian-navys-legacy-at-70-metres',
    title: "Honouring the Royal Canadian Navy's Legacy at 70 Metres",
    date: '2025-09-22',
    category: 'Field Notes',
    readTime: 2,
    excerpt:
      'An update on our work documenting HMCS Canada in deep water and the technical diving approaches used to record the wreck.',
    image: '/images/Honouring the Royal Canadian.png',
    content: `
  <h2 className="mb-6 text-2xl font-semibold leading-tight text-[var(--color-foreground)] md:text-3xl">
    The HMCS <em>Canada</em> Expedition 2025
  </h2>

  <p className="mb-6">
    This December, a Canadian team of technical divers will descend to 70
    metres in the Florida Straits to digitally document HMCS <em>Canada</em>
    —our country’s first purpose-built warship. The expedition coincides
    with the 115th anniversary of the Royal Canadian Navy, which the mission
    proudly honours. Built in 1904 as CGS <em>Canada</em> for the Department
    of Marine and Fisheries, this armed vessel served both as a fisheries
    patrol ship and a training platform for naval recruits, even before the
    RCN was formally established in 1910. Transferred to the Navy in 1915,
    she became the RCN’s second flagship, escorting wartime convoys and
    surviving the Halifax Explosion. After the war, she was sold and later
    converted into the passenger liner <em>Queen of Nassau</em>, which sank
    in 1926. The wreck now lies upright and remarkably well-preserved in
    challenging waters marked by strong currents and limited visibility—out
    of range of recreational divers. The HMCS <em>Canada</em> Expedition
    2025 will produce the first high-resolution 3D photogrammetric model of
    the wreck, in collaboration with the National Oceanic and Atmospheric
    Administration (NOAA), who will also provide archaeological and
    ecological analysis. The expedition has been recognized as a Flag
    Expedition of both the Royal Canadian Geographical Society and The
    Explorers Club, with financial support from Navigatr Group Inc., the
    Royal Canadian Geographical Society, the Jackman Foundation, Shearwater
    Research and White’s Drywear. With strong currents and limited
    visibility often beginning below 30 metres, our team of technical divers
    will be hot dropped into the water while the dive vessel is still
    moving, enabling a more accurate drift descent onto the wreck of HMCS
    <em>Canada</em>.
  </p>

  <p className="mb-6">
    All results will be made freely available to museums, scientific
    institutions, universities, schools, media, and the public—honouring the
    service and sacrifice of those who have served in the Royal Canadian
    Navy. For more information, visit 
    <a
      href="https://www.hmcscanadaexpedition.org/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-[var(--color-accent)] underline underline-offset-4 transition-opacity hover:opacity-80"
    >
      www.hmcscanadaexpedition.org
    </a>
    .
  </p>

  <p className="mb-8 font-medium text-[var(--color-foreground)]">
    —Joseph Frey, CD, FRCGS
  </p>

  <p className="border-t border-[var(--color-border)] pt-5 text-sm leading-6 text-[var(--color-foreground)]/70">
    Originally published in <em>Members News</em>,
    <strong>Royal Canadian Military Institute</strong>, September-October
    2025.
  </p>
    `,
  },

  {
    slug: 'making-a-dpv-mounted-photogrammetry-sled',
    title: 'Crawl, walk, run; the making of a DPV mounted photogrammetry sled',
    date: '2025-09-22',
    category: 'Expedition Technology',
    readTime: 2,
    excerpt:
      'How we developed a Diver Propulsion Vehicle mounted sled to capture stable, repeatable imagery for 3D models.',
    image: '/images/images.squarespace-cdn.jpg',
    content: `
      <p>
        This post walks through prototyping and testing of a DPV-mounted
        photogrammetry sled used during survey operations.
      </p>
    `,
  },
]

export function findPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug) || null
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat('en-CA', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}
