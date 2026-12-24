> **Superseded on 24 Dec 2026 (evening).** The gallery is now 14 opening photos and 87 cards: every photo below, plus stock (13 in the opening, 15 cards). The current list is `src/content/m/gallery.ts`; the reasons are in `docs/decisions.md`. What follows still holds for the client's 73 photos.

# Gallery: what is shown and what was left out (24 Dec 2026)

`/gallery` shows **73 photos**, all from marriotz.com. 67 are project photos (the project pages use 130); the rest are larger files from its services, slider and about pages. List and order: `src/content/m/gallery.ts`.

Titles are ours and say only what the picture shows. **An engineer should read them once.**

## No client named (17)
marriotz.com shows these under more than one client, or under none, so the page does not say whose site it is. The client should tell us:
`switchyard`, `yard-control-room`, `bus-duct`, `Shri-2`, `services-5-15`, `services-5-12`, `Khed-1`, `Iljin-Shirwal-1`, `Ajutech-2`, `Ajutech-3`, `Lenzing-1`, `Lenzing-3`, `Cap-2`, `sms-3`, `ts-2`, `Flip-2`, `Iljin-Shirwal-2`

## Left out of the 130 (63)
- **Same photo or same scene as one already shown** (18): Nipro-2, Khed-3, Msedcl-1, Iljin-2, Bramha-2, ts-1, IH-2, Aryan-1, Madhu-3, Linear-1, Linear-2, India-Bulls-1, sm-india-2, Prakash-3, MSEDCL-Rastapeth-3, Cap-1, Marvel-3, jyoti-3
- **Product cut-out on white** (8): Nipro-1, Ajutech-1, Madhu-2, Orbittal-Electromech-1, SHANTI-1, Prakash-2, HITE-3, dc-3
- **"EEP" watermark (another publisher), or the same picture cropped** (4): Khed-2, Marvel-2, Walchandnagar-2, EVIO-2
- **Poster, diagram or picture with lettering** (3): Msedcl-3, Sharayu-3, Accurate-2
- **Looks like stock: BVG photos, please check with the client** (3): BVG-1, BVG-2, BVG-3
- **Unclear or weak picture** (2): Msedcl-2, msedcl-infra-1
- **Rooms, offices, warehouses, street lights, desks and handshakes: finished interiors or stock, no electrical work to see** (25): Lenzing-2, Ahura-1, Ahura-2, Mahindra-1, Mahindra-2, Flip-3, Bramha-3, Eon-1, Eon-2, Eon-3, IH-1, IH-3, Sharayu-1, Sharayu-2, Hyatt-1, Hyatt-2, Orbittal-Electromech-4, EVIO-1, EVIO-5, India-Bulls-2, MERLIN-LT-1, EFC-1, EFC-2, EFC-3, dc-1

The project pages still show their own photos as before, repeats included.
