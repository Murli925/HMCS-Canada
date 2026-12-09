export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export type VideoGalleryItem = {
  src: string;
  title: string;
  caption?: string;
  poster?: string;
  credit?: string;
  autoPlay?: boolean;
};

export const expeditionVideos: VideoGalleryItem[] = [
  {
    src: '/videos/project-video/01-camera-sled-bow-deck-1.mp4',
    title: '',
    caption: 'Photogrammetry specialist and expedition diver Roger Lacasse deploys a camera-and-lighting sled to document the bow and deck of HMCS Canada. Video credit: Ewan Anderson / HMCS Canada Expedition 2025',
    poster: '',
  },
    {
    src: '/videos/project-video/02-first-motion-footage-1.mp4',
    title: '',
    caption: 'Likely the first motion footage ever recorded of HMCS Canada in its more than century-long history. The video documents key identifying features, including the distinctive curved bow, collapsed bridge, upper hull and stern remains, and deck areas once planked in wood and now lost to marine wood-boring organisms. Invasive lionfish are visible, illustrating how this historic First World War–era warship has become part of a modern marine ecosystem. Video credit: Ewan Anderson / HMCS CanadaExpedition 2025',
    poster: '',
  },
      {
    src: '/videos/project-video/03-port-propeller-drive-shaft-1.mp4',
    title: '',
    caption: 'The remaining port-side propeller and drive shaft of HMCS Canada. This propeller represents what the starboard propeller would have looked like prior to its complete loss, documented in the following video. Notably, two of the port propeller’s four blades have been cleanly sheared off, suggesting a high-energy failure event. Video credit: Jason Cook / HMCS Canada Expedition 2025',
    poster: '',
  },
        {
    src: '/videos/project-video/04-starboard-propeller-absent-1.mp4',
    title: '',
    caption: 'Motion footage of the starboard side of HMCS Canada where the starboard propeller and drive shaft are entirely absent. When contrasted with the surviving port-side assembly documented in Video 39, the loss highlights a pronounced asymmetry in the wreck’s propulsion remains. The cause and timing of this damage remain undetermined. Video credit: Jason Cook / HMCS CanadaExpedition 2025',
    poster: '',
  },
  {
    src: '/videos/project-video/05-spare-propellers-debris-field-1.mp4',
    title: '',
    caption: 'Motion footage of two completely intact spare propellers resting within the debris field of HMCS Canada. These spare propellers likely slid off the deck as the ship sank and were not part of the installed propulsion system. Their pristine condition provides a clear reference for how the ship’s port and starboard propellers would have appeared when originally fitted. Video credit: Jason Cook / HMCS Canada Expedition 2025',
    poster: '',
  },
    {
    src: '/videos/project-video/06-divers-preparing-to-enter-water-1.mp4',
    title: '',
    caption: 'A 2½-minute sequence documenting expedition divers Guy Shockey and Rob DeProy preparing to enter the water with full technical diving equipment, including Diver Propulsion Vehicles (DPVs), a camera sled, and multiple breathing-gas cylinders. The footage follows the divers from final checks through water entry and submergence, illustrating the logistical complexity of deploying technical divers for deep wreck documentation. Video credit: Joseph Frey / HMCS CanadaExpedition 2025',
    poster: '',
  },
      {
    src: '/videos/project-video/07-diver-deployment-from-stern-1.mp4',
    title: '',
    caption: 'This sequence documents the controlled deployment of our photogrammetry specialist Roger Lacasse from the stern of Pisces under pitching sea conditions encountered on three of the four operational days. The footage highlights the risks associated with launching a fully equipped technical diver—carrying approximately 136 kilograms (300 pounds) of equipment—while the vessel is in motion. Effective crew coordination, timing, and physical support are critical to reducing the risk of knee and lower-limb injuries during entry. Video credit: Joseph Frey / HMCS CanadaExpedition 2025',
    poster: '',
  },
];

export const expeditionGallery: GalleryItem[] = [
  {
    src: '/images/gallery/DSC05651.jpg',
    alt: 'Diver Jason Cook relaxes during decompression at 15 m (50 feet) below the dive vessel, the 30-foot Island Hopper Pisces.',
    caption:
      'Diver Jason Cook relaxes during decompression at 15 m (50 feet) below the dive vessel, the 30-foot Island Hopper Pisces.',
  },
  {
    src: '/images/gallery/DSC05639.jpg',
    alt: 'Diver Jason Cook unfurls the expedition’s Royal Canadian Navy ensign beneath the bow and port anchor of gallery Canada, commemorating the Navy’s 115th anniversary. This may represent the first time an RCN ensign has been flown or displayed in association with Canada since the ship was paid off (decommissioned) in 1919.',
    caption:
      'Diver Jason Cook unfurls the expedition’s Royal Canadian Navy ensign beneath the bow and port anchor of gallery Canada, commemorating the Navy’s 115th anniversary. This may represent the first time an RCN ensign has been flown or displayed in association with Canada since the ship was paid off (decommissioned) in 1919.',
  },
  {
    src: '/images/gallery/3.+DSC05687.webp',
    alt: 'One of two spare propellers, entangled with modern anchor rope, resting on the seafloor at 69 m (225 feet) near the stern of the wreck.',
    caption:
      'One of two spare propellers, entangled with modern anchor rope, resting on the seafloor at 69 m (225 feet) near the stern of the wreck.',
  },
  {
    src: '/images/gallery/4.+DSC05690.webp',
    alt: 'Two spare propellers resting on the seafloor at 69 m (225 feet) near the stern of the wreck site. A modern boat anchor, chain, rope, and fishing line are entangled around the heavy propellers.',
    caption:
      'Two spare propellers resting on the seafloor at 69 m (225 feet) near the stern of the wreck site. A modern boat anchor, chain, rope, and fishing line are entangled around the heavy propellers.',
  },
  {
    src: '/images/gallery/13.+DSC05747.webp',
    alt: 'Divers Roger Lacasse and Kelvin Davidson returning to the 30-foot Island Hopper Pisces at the conclusion of a dive.',
    caption:
      'Divers Roger Lacasse and Kelvin Davidson returning to the 30-foot Island Hopper Pisces at the conclusion of a dive.',
  },
  {
    src: '/images/gallery/18.+DSC05787.webp',
    alt: 'Detail view of the anchor windlass on the foredeck of gallery Canada under artificial illumination.',
    caption:
      'Detail view of the anchor windlass on the foredeck of gallery Canada under artificial illumination.',
  },
  {
    src: '/images/gallery/17.+DSC05782.webp',
    alt: 'Diver Jason Cook illuminates the anchor windlass on the foredeck of gallery Canada.',
    caption:
      'Diver Jason Cook illuminates the anchor windlass on the foredeck of gallery Canada.',
  },
  {
    src: '/images/gallery/19.+DSC05795.webp',
    alt: 'A decaying fishing net, entangled on the wreck for more than a quarter century, still covers part of the engine-room roof and skylights.',
    caption:
      'A decaying fishing net, entangled on the wreck for more than a quarter century, still covers part of the engine-room roof and skylights.',
  },
  {
    src: '/images/gallery/10.+DSC05718.webp',
    alt: 'Diver Jason Cook illuminates the port-side propeller of gallery Canada at 67 m (220 feet).',
    caption:
      'Diver Jason Cook illuminates the port-side propeller of gallery Canada at 67 m (220 feet).',
  },
  {
    src: '/images/gallery/22.+G0038099.webp',
    alt: 'Photogrammetry specialist and expedition diver Roger Lacasse deploys a camera-and-lighting sled to document the wreck site.',
    caption:
      'Photogrammetry specialist and expedition diver Roger Lacasse deploys a camera-and-lighting sled to document the wreck site.',
  },
    {
    src: '/images/gallery/23.+G0048106.jpg',
    alt: 'Photogrammetry specialist and expedition diver Roger Lacasse deploys a camera-and-lighting sled to document the wreck site.',
    caption:
      'Photogrammetry specialist and expedition diver Roger Lacasse deploys a camera-and-lighting sled to document the wreck site.',
  },
  {
    src: '/images/gallery/15.+DSC05772.webp',
    alt: 'Roger Lacasse uses the photogrammetry sled to capture imagery of the bow of gallery Canada at a depth exceeding 60 m (200 feet).',
    caption:
      'Roger Lacasse uses the photogrammetry sled to capture imagery of the bow of gallery Canada at a depth exceeding 60 m (200 feet).',
  },
  {
    src: '/images/gallery/12.+DSC05743.webp',
    alt: 'Diver Jason Cook illuminates the bow of gallery Canada, surrounded by a school of bar jacks (Carangoides ruber).',
    caption:
      'Diver Jason Cook illuminates the bow of gallery Canada, surrounded by a school of bar jacks (Carangoides ruber).',
  },
  {
    src: '/images/gallery/14.+DSC05771.webp',
    alt: 'Diver Jason Cook illuminates the bow and port-side anchor of gallery Canada.',
    caption:
      'Diver Jason Cook illuminates the bow and port-side anchor of gallery Canada.',
  },
  {
    src: '/images/gallery/11.+DSC05727.webp',
    alt: 'Invasive lionfish (Pterois sp.) and schooling juvenile white grunts (Haemulon plumierii) on the stern deck of gallery Canada.',
    caption:
      'Invasive lionfish (Pterois sp.) and schooling juvenile white grunts (Haemulon plumierii) on the stern deck of gallery Canada.',
  },
  {
    src: '/images/gallery/26.+Diver+Propulsion+Vehicles+and+Tanks.webp',
    alt: 'Diver Propulsion Vehicles (DPVs) and breathing-gas cylinders staged for the expedition’s technical dive team. Fully equipped, each technical diver carried approximately 300 pounds (136kilograms) of equipment per dive.',
    caption:
      'Diver Propulsion Vehicles (DPVs) and breathing-gas cylinders staged for the expedition’s technical dive team. Fully equipped, each technical diver carried approximately 300 pounds (136kilograms) of equipment per dive.',
  },
  {
    src: '/images/gallery/12.+DSC05743.webp',
    alt: 'Dive teammates Roger Lacasse and Kelvin Davidson grasp the ascent line just before surfacing, while second team member Jason Cook decompresses below.',
    caption:
      'Dive teammates Roger Lacasse and Kelvin Davidson grasp the ascent line just before surfacing, while second team member Jason Cook decompresses below.',
  },
  {
    src: '/images/gallery/21.+DSC05805.webp',
    alt: 'Detail view of the fishing net entanglement over the engine-room skylights of gallery Canada.',
    caption:
      'Detail view of the fishing net entanglement over the engine-room skylights of gallery Canada.',
  },
  {
    src: '/images/gallery/25.+RCGS+Expedition+Flag.webp',
    alt: 'Joseph Frey with a Royal Canadian Geographical Society expedition flag above the wreck of gallery Canada.',
    caption:
      'Joseph Frey with a Royal Canadian Geographical Society expedition flag above the wreck of gallery Canada.',
  },
  {
    src: '/images/gallery/20.+DSC05801.webp',
    alt: 'Diver Jason Cook illuminates a decaying fishing net draped across the engine-room skylights.',
    caption:
      'Diver Jason Cook illuminates a decaying fishing net draped across the engine-room skylights.',
  },
  {
    src: '/images/gallery/7.+DSC05698.webp',
    alt: 'Brackets that once supported the starboard propeller shaft. Both the shaft and propeller are missing from the wreck site.',
    caption:
      'Brackets that once supported the starboard propeller shaft. Both the shaft and propeller are missing from the wreck site.',
  },
  {
    src: '/images/gallery/5.+DSC05694.webp',
    alt: 'A broken deck fitting (foreground), tangled in fishing line, within the starboard-side debris field near the pair of spare propellers (background).',
    caption:
      'A broken deck fitting (foreground), tangled in fishing line, within the starboard-side debris field near the pair of spare propellers (background).',
  },
  {
    src: '/images/gallery/24.+Ewan+Anderson+decompressing.webp',
    alt: 'Ewan Anderson completing 65 minutes of decompression following a 25-minute dive on gallery',
    caption:
      'Ewan Anderson completing 65 minutes of decompression following a 25-minute dive on gallery',
  },
  {
    src: '/images/gallery/36.+Group+Photo.webp',
    alt: 'Group photograph. Front row (left to right): Kelvin Davidson (with RCGS expedition flag), Ewan Anderson (with Explorers Club expedition flag). Back row (left to right): Rob DeProy, Guy Shockey, Joseph Frey, Roger Lacasse, Brenda Altmeier (NOAA), Matthew Lawrence (NOAA), Jason Cook.',
    caption:
      'Group photograph. Front row (left to right): Kelvin Davidson (with RCGS expedition flag), Ewan Anderson (with Explorers Club expedition flag). Back row (left to right): Rob DeProy, Guy Shockey, Joseph Frey, Roger Lacasse, Brenda Altmeier (NOAA), Matthew Lawrence (NOAA), Jason Cook.',
  },
  {
    src: '/images/gallery/9.+DSC05714.webp',
    alt: 'Diver Jason Cook illuminates the port-side propeller and stern of gallery Canada at a depth of 67 m (220 feet).',
    caption:
      'Diver Jason Cook illuminates the port-side propeller and stern of gallery Canada at a depth of 67 m (220 feet).',
  },
  {
    src: '/images/gallery/27.+Unloading+Van.webp',
    alt: 'Unloading one of four vans and SUVs of dive equipment on the first morning of the expedition.',
    caption:
      'Unloading one of four vans and SUVs of dive equipment on the first morning of the expedition.',
  },
  {
    src: '/images/gallery/28.+Loading+Dive+Boat.webp',
    alt: 'Loading the expedition dive vessel Pisces on the first morning of operations. From left to right: Roger Lacasse, 3D Photogrammetry Lead; Luke Dunn, First Mate; and Jeff Knapp, Captain. Pisces and her crew are operated by Horizon Divers, Key Largo.',
    caption:
      'Loading the expedition dive vessel Pisces on the first morning of operations. From left to right: Roger Lacasse, 3D Photogrammetry Lead; Luke Dunn, First Mate; and Jeff Knapp, Captain. Pisces and her crew are operated by Horizon Divers, Key Largo.',
  },
  {
    src: '/images/gallery/8.+DSC05703.webp',
    alt: 'The stern of gallery Canada, bent and twisted when the sinking ship struck the seafloor nearly 70 m (230 feet) below the surface. The structure is now heavily encrusted with marine life, draped with fishing line, and inhabited by multiple fish species.',
    caption:
      'The stern of gallery Canada, bent and twisted when the sinking ship struck the seafloor nearly 70 m (230 feet) below the surface. The structure is now heavily encrusted with marine life, draped with fishing line, and inhabited by multiple fish species.',
  },
  {
    src: '/images/gallery/6.+DSC05695.webp',
    alt: 'Schooling juvenile grunts and bogas (Haemulon sp.) with the wreck of gallery Canada looming in the background.',
    caption:
      'Schooling juvenile grunts and bogas (Haemulon sp.) with the wreck of gallery Canada looming in the background.',
  },
  {
    src: '/images/gallery/16.+DSC05778.webp',
    alt: 'A school of scads (Decapterus sp.) swims over the anchor windlass on the foredeck as diver Jason Cook films using high-intensity underwater lighting.',
    caption:
      'A school of scads (Decapterus sp.) swims over the anchor windlass on the foredeck as diver Jason Cook films using high-intensity underwater lighting.',
  },
  {
    src: '/images/gallery/29.-Ewan-and-Kelvin.webp',
    alt: 'Ewan Anderson (left) and Kelvin Davidson prepare for the day’s dive as Pisces departs Caloosa Cove Marina on Lower Matecumbe Key for the gallery Canada site, 6 miles (10 kilometres) offshore.',
    caption:
      'Ewan Anderson (left) and Kelvin Davidson prepare for the day’s dive as Pisces departs Caloosa Cove Marina on Lower Matecumbe Key for the gallery Canada site, 6 miles (10 kilometres) offshore.',
  },
   {
    src: '/images/gallery/31.-Team-2.webp',
    alt: 'Preparing to deploy Team 2 onto the wreck of gallery Canada. From left to right: Ewan Anderson, Guy Shockey, Luke Dunn, Rob DeProy, Jason Cook, Roger Lacasse.',
    caption:
      'Preparing to deploy Team 2 onto the wreck of gallery Canada. From left to right: Ewan Anderson, Guy Shockey, Luke Dunn, Rob DeProy, Jason Cook, Roger Lacasse.',
  },
    
  {
    src: '/images/gallery/30.-Rob-DeProy.webp',
    alt: 'Rob DeProy, retired Coxswain of the Royal Canadian Navy’s Fleet Diving Unit (Pacific), preparing his equipment for a dive on gallery Canada.',
    caption:
      'Rob DeProy, retired Coxswain of the Royal Canadian Navy’s Fleet Diving Unit (Pacific), preparing his equipment for a dive on gallery Canada.',
  },
   {
    src: '/images/gallery/32.+Guy+Shockey+and+Kelvin+Davidson.webp',
    alt: 'Guy Shockey and Kelvin Davidson prepare to dive. From left to right: Luke Dunn, Rob DeProy, Jason Cook, Guy Shockey, Kelvin Davidson.',
    caption:
      'Guy Shockey and Kelvin Davidson prepare to dive. From left to right: Luke Dunn, Rob DeProy, Jason Cook, Guy Shockey, Kelvin Davidson.',
  },
   {
    src: '/images/gallery/33.-Ewan,-Guy-and-Jason.webp',
    alt: 'Ewan Anderson (left) and Jason Cook (right) prepare to dive while being assisted by Expedition Lead Diver Guy Shockey (centre).',
    caption:
      'Ewan Anderson (left) and Jason Cook (right) prepare to dive while being assisted by Expedition Lead Diver Guy Shockey (centre).',
  },
   {
    src: '/images/gallery/34.-Roger-Lacasse.webp',
    alt: 'Roger Lacasse, 3D Photogrammetry Lead, suiting up for a dive on gallery Canada.',
    caption:
      'Roger Lacasse, 3D Photogrammetry Lead, suiting up for a dive on gallery Canada.',
  },
  {
    src: '/images/gallery/35.-Three-teams.webp',
    alt: 'The expedition’s three two-person dive teams assembled on deck. Team 1 (left, stern): Roger Lacasse and Guy Shockey. Team 2 (centre, left to right): Ewan Anderson and Jason Cook. Team 3 (left, forward, backs turned): Rob DeProy and Kelvin Davidson.',
    caption:
      'The expedition’s three two-person dive teams assembled on deck. Team 1 (left, stern): Roger Lacasse and Guy Shockey. Team 2 (centre, left to right): Ewan Anderson and Jason Cook. Team 3 (left, forward, backs turned): Rob DeProy and Kelvin Davidson.',
  },

   {
    src: '/images/gallery/200.+DSC05726_small.webp',
    alt: 'Lionfish (Pterois sp.) are well-established on the wreck of the gallery Canada.',
    caption:
      'Lionfish (Pterois sp.) are well-established on the wreck of the gallery Canada.',
  },

  {
    src: '/images/gallery/201.+DSC05732.webp',
    alt: 'A Goliath Grouper (Epinephelus itajara) flees from expedition divers, despite its substantial size (likely over 2 m (6 feet) long and weighing more than 180 kg (400 lbs).',
    caption:
      'A Goliath Grouper (Epinephelus itajara) flees from expedition divers, despite its substantial size (likely over 2 m (6 feet) long and weighing more than 180 kg (400 lbs).',
  },
]



export const starboardGallery: GalleryItem[] = [
  {
    src: '/images/starboard/101-HMCS-Canada_Port.webp',
    alt: 'Close-up of the photogrammetry model highlighting hull fracture features on the port side of HMCS Canada.',
    caption:
      'Close-up of the photogrammetry model highlighting hull fracture features on the port side of HMCS Canada.',
  },
  {
    src: '/images/starboard/102-HMCS-Canada_Port_Bow.webp',
    alt: 'HMCS Canada photogrammetry model viewed from the port bow. The anchor and the vessel’s distinctive bow form are visible in the foreground.',
    caption:
      'HMCS Canada photogrammetry model viewed from the port bow. The anchor and the vessel’s distinctive bow form are visible in the foreground.',
  },
  {
    src: '/images/starboard/103-HMCS-Canada_Starboard.webp',
    alt: 'HMCS Canada photogrammetry model viewed from the starboard side.',
    caption:
      'HMCS Canada photogrammetry model viewed from the starboard side.',
  },
  {
    src: '/images/starboard/104-HMCS-Canada_Starboard_w_Background.webp',
    alt: 'HMCS Canada photogrammetry model viewed from the starboard side, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
    caption:
      ' HMCS Canada photogrammetry model viewed from the starboard side, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
  },
  {
    src: '/images/starboard/105-HMCS-Canada_Starboard_Bow.webp',
    alt: 'HMCS Canada photogrammetry model viewed from the starboard bow. The anchor and the vessel’s distinctive bow shape are visible in the foreground.',
    caption:
      'HMCS Canada photogrammetry model viewed from the starboard bow. The anchor and the vessel’s distinctive bow shape are visible in the foreground.',
  },
  {
    src: '/images/starboard/106-HMCS-Canada_Starboard_Bow_w_Background(1).webp',
    alt: 'HMCS Canada photogrammetry model viewed from the starboard bow, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
    caption:
      'HMCS Canada photogrammetry model viewed from the starboard bow, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
  },
  {
    src: '/images/starboard/107-HMCS-Canada_Starboard_Stern.webp',
    alt: 'HMCS Canada photogrammetry model viewed from the starboard stern.',
    caption:
      'HMCS Canada photogrammetry model viewed from the starboard stern.',
  },
  {
    src: '/images/starboard/108-HMCS-Canada_Starboard_Stern_w_Background.webp',
    alt: 'HMCS Canada photogrammetry model viewed from the starboard stern, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
    caption:
      'HMCS Canada photogrammetry model viewed from the starboard stern, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
  },
  {
    src: '/images/starboard/109-HMCS-Canada_Top_View.webp',
    alt: 'HMCS Canada photogrammetry model viewed from directly above, revealing internal framing and collapsed deck structures.',
    caption:
      'HMCS Canada photogrammetry model viewed from directly above, revealing internal framing and collapsed deck structures.',
  },
  {
    src: '/images/starboard/110-HMCS-Canada_Top_View_w_Logo(1).webp',
    alt: 'HMCS Canada photogrammetry model viewed from directly above with expedition insignia.',
    caption:
      'HMCS Canada photogrammetry model viewed from directly above with expedition insignia.',
  },
  {
    src: '/images/starboard/115-HMCS-Canada_Stern_hanging.webp',
    alt: 'Aft portion of the HMCS Canada photogrammetry model showing evidence of significant sediment scouring by prevailing currents.',
    caption:
      'Aft portion of the HMCS Canada photogrammetry model showing evidence of significant sediment scouring by prevailing currents.',
  },
  {
    src: '/images/starboard/106-HMCS-Canada_Starboard_Bow_w_Background.webp',
    alt: 'HMCS Canada photogrammetry model viewed from the starboard bow, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
    caption:
      'HMCS Canada photogrammetry model viewed from the starboard bow, with expedition insignia in the foreground and a historical photograph of HMCS Canada (summer 1918) in the background.',
  },
  {
    src: '/images/starboard/110-HMCS-Canada_Top_View_w_Logo.webp',
    alt: 'HMCS Canada photogrammetry model viewed from directly above with expedition insignia.',
    caption:
      'HMCS Canada photogrammetry model viewed from directly above with expedition insignia.',
  },
  {
    src: '/images/starboard/112-HMCS-Canada_Port_Fracture.webp',
    alt: 'Close-up of the photogrammetry model highlighting hull fracture features on the starboard side of HMCS Canada.',
    caption:
      'Close-up of the photogrammetry model highlighting hull fracture features on the starboard side of HMCS Canada.',
  },
   {
    src: '/images/starboard/111-HMCS-Canada_Starboard_Fracture.webp',
    alt: 'Close-up of the photogrammetry model highlighting hull fracture features on the port side of HMCS Canada.',
    caption:
      'Close-up of the photogrammetry model highlighting hull fracture features on the port side of HMCS Canada.',
  },
   {
    src: '/images/starboard/113-HMCS-Canada-D2-2-0022167.webp',
    alt: 'Underwater photograph confirming hull fracture features documented in the photogrammetry model on the starboard side of HMCS Canada.',
    caption:
      'Underwater photograph confirming hull fracture features documented in the photogrammetry model on the starboard side of HMCS Canada.',
  },
 
]