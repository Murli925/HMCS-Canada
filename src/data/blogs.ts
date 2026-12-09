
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
    image: '/images/Image-Hand-held-camera.JPG',
    content: `
     <div className="blog-content max-w-4xl text-base leading-8 text-[var(--color-foreground)]">
  <p className="mb-6">
    Photogrammetry is a powerful technique that allows the creation of
    detailed 3D models from photographs. The number of pictures required
    depends on the size and complexity of the target. Underwater, the number
    of required pictures will also be influenced by the distance the target
    at which can be seen clearly, as well as the amount of ambient light
    available. The number of pictures will vary from a few dozen for small
    objects, to a few hundred for a power boat size wreck and a few thousands
    for large wrecks.
  </p>

  <p className="mb-6">
    Naturally, when starting in photogrammetry, divers typically use a
    hand-held camera or video system and swim around their chosen target to
    collect data. This is clearly the most affordable way to create models.
    However, it quickly becomes very difficult to work if the wreck site is
    in an area with current. Additionally, having to swim around the site
    quickly creates gas supply and decompression related limits on the size
    and depth of targets that can realistically be modelled. Data from
    multiple dives can be combined, but this comes at additional cost and
    time. These become critical limitations on a deep and large site like
    that of the HMCS <em>Canada</em>.
  </p>

  <figure className="my-10">
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
      <img
        src="/images/Image-Hand-held-camera.JPG"
        alt="Diver scanning a wreck using a hand-held camera system"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
    <figcaption className="mt-3 text-sm italic leading-6 text-[var(--color-foreground)]/70">
      Diver scanning a wreck using a hand-held camera system
    </figcaption>
  </figure>

  <p className="mb-6">
    I’ve been looking for a way to efficiently perform photogrammetry scans
    of deep and large targets for two and half years. Since no commercially
    available option exists, I endeavoured to develop a solid and stable
    Diver Propulsion Vehicle (DPV) mounted platform to hold lights and
    cameras.
  </p>

  <p className="mb-6">
    From the start, it was clear that such a system needed to be neutral and
    trimmed. Ideally, it would be suitable for long distance travel too. A
    first DPV nose mounted photogrammetry platform was developed with
    inspiration from systems designed by Holger Buss and Brian Bosveld; and
    assembled with help from Richard Larocque.
  </p>

  <p className="mb-6">
    The nose mounted rig was based on a 2 m / 6.5’ long collapsible bar that
    pivoted on a centre axis. The system was mounted on the DPV nose using a
    flexible-rubber pipe coupler secured with hose clamps. Three GoPro
    cameras and four lights were mounted along the length of the bar. The
    buoyancy was obtained by filling the centre mount with closed-cell foam
    designed for commercial Remotely Operated Vehicles and photography
    buoyancy floats at the end of each arm. The rig was first tested with
    diver support from Marc-Antoine Perreault during the early spring of
    2024 at Centeen Park in Brockville, Ontario.
  </p>

  <figure className="my-10">
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
      <img
        src="/images/Image+2+First-Sled.jpg"
        alt="Nose mounted photogrammetry rig first test run"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
    <figcaption className="mt-3 text-sm italic leading-6 text-[var(--color-foreground)]/70">
      Nose Mounted photogrammetry rig first test run
    </figcaption>
  </figure>

  <p className="mb-6">
    Although, the rig tests were successful in producing 
    <a
      href="https://skfb.ly/oSMEK"
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-[var(--color-accent)] underline underline-offset-4 hover:opacity-80"
    >
      3D models of large areas
    </a>
    at a much faster speed than swimming; it proved difficult to handle
    underwater. The deployment of the arm sections required careful
    manipulation before initiating the scan and for storage once the scan
    completed. The DPV nose mounting made it difficult to handle the DPV in
    tight turns. The large leaver arms also generated enough torque to spin
    the bar on the centre pivot post. The lights proved to be too weak for
    dark conditions. The configuration limited the options for increasing
    buoyancy and adjust system trim. The mounting rubber pipe reduction also
    limited the DPV compatibility due to the diameter specific mounting.
    Moreover, the pipe coupling to the DPV was not the most secure and
    risked coming undone while travelling at high-speed.
  </p>

  <p className="mb-6">
    For the second iteration of DPV mounted photogrammetry system, an
    extended set of requirements was drafted based on the lessons learnt
    from the first system along with inspiration from the Australian team
    WreckSploration work. First, the second system iteration still needed to
    be neutral and easily trimmed. It had to be easy to manipulate on the
    surface and underwater, requiring minimal manipulations to initiate and
    terminate a scan. It had to be compatible with multiple DPV’s with an
    adjustable mounting system that can fit various diameters and
    dimensions. Following a quick survey of DPV dimensions, maximal
    compatibility imposed a maximum length of 40 cm / 16” and width 75 cm /
    30”. The system needed a way to generate at least 2 kg / 4.5 lb of
    buoyancy to offset the weight of the system, cameras and lights and
    provide reserve buoyancy capacity. The floats had to be attached in a
    way that allowed them to be added and removed at will. It also needed a
    way to adjust weight positioning to fine-tune trim. Finally, it needed
    to be easily disassembled for air travel, and fit in a suitcase or a
    golf bag container.
  </p>

  <figure className="my-10">
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
      <img
        src="/images/Image+3+Second-sled-concept.webp"
        alt="Photogrammetry sled concept sketch"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
    <figcaption className="mt-3 text-sm italic leading-6 text-[var(--color-foreground)]/70">
      Photogrammetry sled concept sketch
    </figcaption>
  </figure>

  <p className="mb-6">
    Those requirements were used to draft a photogrammetry sled concept
    sketch. A working prototype was assembled in August 2025 with the help
    of Guy Shockey using off-the-shelf components. The frame was assembled
    using extruded aluminum channels. The floats were made from 65 cm /
    25.5” long 3-inch diameter ABS capped tubing. Mounting points were added
    for two housed action cameras and four strong video lights with 100 m /
    330’ depth ratings. The sled attachment system was based on standard cam
    tank bands secured to the two frame longitudinal bars. A little over 2
    pounds of lead weights was required to achieve neutral buoyancy and
    trim.
  </p>

  <figure className="my-10">
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
      <img
        src="https://images.squarespace-cdn.com/content/v1/67607e2344028b39652e86a2/0ff266b1-98ea-4e2b-ad36-8222131c3c32/Image+4+Second-sled-table.jpg"
        alt="Photogrammetry sled prototype"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
    <figcaption className="mt-3 text-sm italic leading-6 text-[var(--color-foreground)]/70">
      Photogrammetry sled prototype
    </figcaption>
  </figure>

  <figure className="my-10">
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
      <img
        src="https://images.squarespace-cdn.com/content/v1/67607e2344028b39652e86a2/b8f7b80f-8d3c-49c7-b121-78b47dd0f585/Image+5+Second-sled-DPV.jpg"
        alt="Photogrammetry sled prototype mounted on a DPV"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
    <figcaption className="mt-3 text-sm italic leading-6 text-[var(--color-foreground)]/70">
      Photogrammetry sled prototype mounted on a DPV
    </figcaption>
  </figure>

  <p className="mb-6">
    The first test run was performed by myself with diver support provided by
    Tom Crisp and Jason Cook, and with surface support from Guy Shockey. It
    lasted 20 minutes and covered the wreck site of the Robert Kerr in the
    water (13°C) of British Columbia, Canada, and generated 5000 pictures
    which successfully produced a{" "}
    <a
      href="https://skfb.ly/pAtxy?fbclid=IwZXh0bgNhZW0CMTAAYnJpZBExcmluclFrZDlUQVhSYmtITQEehcAgnYXEz5dOtf0dgOzTLSBcWWIccJDNTtVRWPpmGamEQFOKeUusAYCos0Q_aem_-KnIv96EfeRIdlDLYZYmCQ"
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-[var(--color-accent)] underline underline-offset-4 hover:opacity-80"
    >
      low-resolution 3D model
    </a>.
  </p>

  <p className="mb-6">
    The sled performed better than expected during testing. It proved to be
    very stable and maneuverable at depth. Because of the achieved trim
    stability, the sled does require some force to steer, but is very
    manageable underwater and on the surface. It remains sufficiently
    maneuverable to be moved around smaller target features. The first test
    scan was performed at cruising speed while the GoPro cameras were each
    taking two pictures per second. The overlap and clarity of the pictures
    are surprisingly good. Since then, additional test runs confirmed that
    the photogrammetry sled can successfully produce 3D models at velocities
    even higher than cruising speed and that lighting is sufficient to work
    in complete darkness. Based on the photogrammetry sled test results, the
    team is confident that we have an optimized tool to efficiently scan
    large targets with current and at depths that go well beyond recreational
    diving limits.
  </p>

  {/* Add the video source URL to display the test-run video. */}
  <figure className="my-10">
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[var(--color-border)]">
      {/* Replace with the supplied video URL when available. */}
    </div>
    <figcaption className="mt-3 text-sm font-semibold leading-6 text-[var(--color-foreground)]">
      Guy Shockey driving the photogrammetry sled on a test run
    </figcaption>
  </figure>
</div>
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
