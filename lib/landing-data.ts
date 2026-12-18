export type District = {
  slug: string
  name: string
  /** Well-known city/town names people search with */
  cities: string
  /** Honest note on where students can meet us */
  reach: string
}

export const DISTRICTS: District[] = [
  { slug: "thiruvananthapuram", name: "Thiruvananthapuram", cities: "Trivandrum, Neyyattinkara, Attingal", reach: "Visit our Trivandrum office near Vanross Road, Oottukuzhy Junction, or book a call or video session." },
  { slug: "kollam", name: "Kollam", cities: "Kollam, Kottarakara, Anchal, Karunagappally", reach: "We have five offices in Kollam district: Ampalakara (head office), Kottarakara, Kollam town, Anchal and Karunagappally." },
  { slug: "pathanamthitta", name: "Pathanamthitta", cities: "Adoor, Thiruvalla, Pathanamthitta", reach: "Our nearest offices are in Kottarakara and Anchal, and counselling is also available by phone, WhatsApp and video call." },
  { slug: "alappuzha", name: "Alappuzha", cities: "Alappuzha, Kayamkulam, Cherthala", reach: "Our nearest offices are in Karunagappally and Kollam, and counselling is also available by phone, WhatsApp and video call." },
  { slug: "kottayam", name: "Kottayam", cities: "Kottayam, Changanassery, Pala", reach: "Our nearest offices are in Kottarakara and Adimali, and counselling is also available by phone, WhatsApp and video call." },
  { slug: "idukki", name: "Idukki", cities: "Adimali, Thodupuzha, Munnar", reach: "Visit our Adimali office on Service Station Road, or book a call or video session." },
  { slug: "ernakulam", name: "Ernakulam", cities: "Kochi, Ernakulam, Aluva, Muvattupuzha", reach: "Counselling is available by phone, WhatsApp and video call, and our Adimali and Kollam offices are the nearest to visit." },
  { slug: "thrissur", name: "Thrissur", cities: "Thrissur, Irinjalakuda, Chalakudy", reach: "Counselling is available by phone, WhatsApp and video call, with in-person meetings at our offices in central and southern Kerala." },
  { slug: "palakkad", name: "Palakkad", cities: "Palakkad, Ottapalam, Chittur", reach: "Counselling is available by phone, WhatsApp and video call, with in-person meetings at our offices in central and southern Kerala." },
  { slug: "malappuram", name: "Malappuram", cities: "Malappuram, Manjeri, Tirur, Perinthalmanna", reach: "Counselling is available by phone, WhatsApp and video call, with in-person meetings at our offices in central and southern Kerala." },
  { slug: "kozhikode", name: "Kozhikode", cities: "Kozhikode, Calicut, Vatakara, Koyilandy", reach: "Counselling is available by phone, WhatsApp and video call, with in-person meetings at our offices in central and southern Kerala." },
  { slug: "wayanad", name: "Wayanad", cities: "Kalpetta, Mananthavady, Sulthan Bathery", reach: "Counselling is available by phone, WhatsApp and video call, with in-person meetings at our offices in central and southern Kerala." },
  { slug: "kannur", name: "Kannur", cities: "Kannur, Thalassery, Payyannur", reach: "Counselling is available by phone, WhatsApp and video call, with in-person meetings at our offices in central and southern Kerala." },
  { slug: "kasaragod", name: "Kasaragod", cities: "Kasaragod, Kanhangad, Nileshwar", reach: "Counselling is available by phone, WhatsApp and video call, with in-person meetings at our offices in central and southern Kerala." },
]

export function getDistrict(slug: string) {
  return DISTRICTS.find((d) => d.slug === slug)
}

export type Place = {
  slug: string
  name: string
  kind: "gulf" | "west" | "asia"
  /** Study destinations most relevant for families there (slugs of /destinations pages) */
  focus: string[]
  angle: string
}

export const PLACES: Place[] = [
  { slug: "uae", name: "UAE", kind: "gulf", focus: ["canada", "united-kingdom", "germany", "australia"], angle: "Many Malayali families in Dubai, Abu Dhabi, Sharjah and Ajman plan their child's next step right after Class 12. We help you compare studying in Kerala and India with studying abroad, in one honest conversation." },
  { slug: "saudi-arabia", name: "Saudi Arabia", kind: "gulf", focus: ["canada", "united-kingdom", "germany", "australia"], angle: "For Malayali families in Riyadh, Jeddah, Dammam and across the Kingdom, we guide students from school to university, whether the plan is Kerala, India or overseas." },
  { slug: "qatar", name: "Qatar", kind: "gulf", focus: ["canada", "united-kingdom", "germany", "ireland"], angle: "Malayali parents in Doha can plan university admissions, course choice and visas with one counsellor, without travelling to Kerala for meetings." },
  { slug: "kuwait", name: "Kuwait", kind: "gulf", focus: ["canada", "united-kingdom", "germany", "australia"], angle: "We guide Malayali families in Kuwait on university shortlisting, applications, scholarships and student visas." },
  { slug: "oman", name: "Oman", kind: "gulf", focus: ["canada", "united-kingdom", "germany", "ireland"], angle: "From Muscat to Salalah, Malayali families can get clear guidance on admissions in Kerala, India and abroad." },
  { slug: "bahrain", name: "Bahrain", kind: "gulf", focus: ["canada", "united-kingdom", "germany", "ireland"], angle: "We support Malayali students and parents in Bahrain with course selection, university applications and visa planning." },
  { slug: "united-kingdom", name: "the UK", kind: "west", focus: ["united-kingdom", "ireland", "germany", "canada"], angle: "If you or your family are already in the UK, we help with university choices for your children, and with routes for relatives and friends back in Kerala who want to follow." },
  { slug: "canada", name: "Canada", kind: "west", focus: ["canada", "united-kingdom", "australia", "germany"], angle: "Malayali families settled in Canada often guide cousins and younger siblings in Kerala toward study there. We handle the application and visa side properly, so the plan holds up." },
  { slug: "australia", name: "Australia", kind: "west", focus: ["australia", "new-zealand", "canada", "united-kingdom"], angle: "For Malayali communities in Melbourne, Sydney, Perth and beyond, we help students back home choose genuine universities and courses with a clear visa path." },
  { slug: "usa", name: "the USA", kind: "west", focus: ["usa", "canada", "germany", "united-kingdom"], angle: "We help Malayali families in the USA and students in Kerala compare US universities with other destinations on cost, scholarships and outcomes." },
  { slug: "germany", name: "Germany", kind: "west", focus: ["germany", "netherlands", "france", "poland"], angle: "For Malayalis in Germany and students in Kerala planning Germany, we explain public universities, blocked accounts, language needs and visas in plain terms." },
  { slug: "singapore", name: "Singapore", kind: "asia", focus: ["singapore", "malaysia", "australia", "canada"], angle: "We guide Malayali families in Singapore on the next education step for their children, in Asia or further afield." },
  { slug: "malaysia", name: "Malaysia", kind: "asia", focus: ["malaysia", "singapore", "australia", "united-kingdom"], angle: "We guide Malayali families in Malaysia and students in Kerala who are considering Malaysia's twinning and degree programmes." },
]

export function getPlace(slug: string) {
  return PLACES.find((p) => p.slug === slug)
}

/** Display names for /destinations/<slug> links */
export const DESTINATION_NAMES: Record<string, string> = {
  usa: "USA",
  canada: "Canada",
  "united-kingdom": "United Kingdom",
  australia: "Australia",
  germany: "Germany",
  ireland: "Ireland",
  "new-zealand": "New Zealand",
  france: "France",
  netherlands: "Netherlands",
  japan: "Japan",
  singapore: "Singapore",
  malaysia: "Malaysia",
  poland: "Poland",
  uae: "UAE",
  "south-korea": "South Korea",
}
