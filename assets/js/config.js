/* Ram Krishna Restaurant: every business detail lives here.
   Items marked CONFIRM came from the brief and still need the owner's OK. */
window.SITE = {
  name: "Ram Krishna Restaurant",
  shortName: "Ram Krishna",
  nameMr: "राम कृष्णा",
  tagline: "100% Pure Vegetarian · Gujarati, Punjabi, Maharashtrian & South Indian",

  // CONFIRM: address and landmark from the brief.
  address: "Khan Road, near Matheran Railway Station, Matheran, Maharashtra 410102",
  addressShort: "Khan Road, near Matheran Station",
  landmark: "Near Matheran Railway Station & the market",

  // CONFIRM: number from the brief (not visible on the signboard photos). All WhatsApp buttons use it.
  phone: "+917066715996",
  phoneDisplay: "+91 70667 15996",
  whatsapp: "917066715996",

  // CONFIRM: hours from the brief. 24h decimal (22.25 = 10:15 PM). Same every day.
  hours: { weekday: [9, 22.25], weekend: [9, 22.25] },
  hoursText: "Open daily 9:00 AM – 10:15 PM",

  // TODO: swap for the exact Google Maps share link of the listing.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ram+Krishna+Restaurant+Matheran",
  mapsEmbed: "https://maps.google.com/maps?q=Ram%20Krishna%20Restaurant%2C%20Matheran%2C%20Maharashtra%20410102&z=17&output=embed",

  // Shows the "concept preview" strip on the landing page. Keep true until the owner approves.
  previewBanner: true,

  // CONFIRM: delivery comes from the brief and is not verified.
  highlights: [
    { icon: "leaf", label: "100% Pure Veg" },
    { icon: "cup", label: "Fresh Breakfast & Tea" },
    { icon: "thali", label: "Homestyle Thalis" },
    { icon: "users", label: "Family & Group Seating" },
    { icon: "walk", label: "Walk from Matheran Station" },
    { icon: "bag", label: "Dine-in, Takeaway & Delivery" },
  ],
};
