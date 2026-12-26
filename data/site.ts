// Scenic placeholder images (picsum, seeded) for banners — not people.
export const scenic = (seed: string, w = 1600, h = 700) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export type Gender = 'Bride' | 'Groom'

export interface Profile {
  id: string
  name: string
  gender: Gender
  age: number
  height: string
  religion: string
  community: string
  motherTongue: string
  education: string
  profession: string
  income: string
  city: string
  maritalStatus: 'Never married' | 'Divorced' | 'Widowed'
  diet: 'Vegetarian' | 'Non-vegetarian' | 'Eggetarian' | 'Vegan'
  createdBy: 'Self' | 'Parent' | 'Sibling'
  verified: boolean
  about: string
  interests: string[]
  family: string
  partner: string
  photo?: string // path in /public/uploads/... — only photos the member uploaded themselves
  photos?: string[]
  country?: string
  price?: string
  outcallPrice?: string
  location?: string
  adType?: string
  ethnicity?: string
  language?: string
  serviceFor?: string
  rates?: Array<{ duration: string; incall?: number; outcall?: number }>
  services?: string[]
}

// Sample data — fictional people. Replace with real member sign-ups.
export const profiles: Profile[] = [
  { id: 'SB1001', name: 'Shiksha Arora', gender: 'Bride', age: 26, height: "5'4\"", religion: 'Hindu', community: 'Brahmin', motherTongue: 'Hindi', education: 'MBA', profession: 'High Profile Independent Escort• 24 Years', income: '₹10–15 LPA', city: 'London', maritalStatus: 'Never married', diet: 'Vegetarian', createdBy: 'Self', verified: true,
    about: 'Hi, I\'m Shiksha, a stunning 24-year-old independent Europe escort and college girl. I offer passionate, sensual, and unforgettable companionship in Europe. Whether you want a romantic dinner date or a steamy private session in your 5-star hotel, I will make your night truly special. 100% genuine photos and complete satisfaction guaranteed.', interests: ['Travel', 'Cooking', 'Reading', 'Yoga'], family: 'Father retired govt. officer, mother homemaker, one younger brother.', partner: 'Well-educated, respectful and settled in Europe, age 27–31.' },
  { id: 'SB1002', name: 'Rahul M.', gender: 'Groom', age: 29, height: "5'10\"", religion: 'Hindu', community: 'Agarwal', motherTongue: 'Hindi', education: 'B.Tech', profession: 'Premium Male Escort • 29 Years', income: '₹20–25 LPA', city: 'Manchester', maritalStatus: 'Never married', diet: 'Vegetarian', createdBy: 'Parent', verified: true,
    about: 'Hi, I’m Rahul, a confident 29-year-old premium male companion offering warm, discreet, and respectful private companionship in Europe.', interests: ['Badminton', 'Road trips', 'Music'], family: 'Business family, one elder sister (married).', partner: 'Graduate, kind and independent, age 24–28.' },
  { id: 'SB1003', name: 'Priya K.', gender: 'Bride', age: 24, height: "5'3\"", religion: 'Hindu', community: 'Rajput', motherTongue: 'Garhwali', education: 'M.Sc', profession: 'College Girl Escort • 24 Years', income: '₹4–6 LPA', city: 'Birmingham', maritalStatus: 'Never married', diet: 'Vegetarian', createdBy: 'Parent', verified: true,
    about: 'Hi, I’m Priya, a charming 24-year-old college companion. I offer friendly, elegant, and private escort experiences for guests in Europe.', interests: ['Music', 'Teaching', 'Gardening'], family: 'Joint family, father runs a shop, two sisters.', partner: 'Caring, settled, from Europe preferred.' },
  { id: 'SB1004', name: 'Arjun T.', gender: 'Groom', age: 31, height: "6'0\"", religion: 'Sikh', community: 'Jat', motherTongue: 'Punjabi', education: 'MBBS, MD', profession: 'VIP Male Companion • 31 Years', income: '₹25+ LPA', city: 'Leeds', maritalStatus: 'Never married', diet: 'Non-vegetarian', createdBy: 'Self', verified: true,
    about: 'Hi, I’m Arjun, a polished 31-year-old VIP companion. I provide refined, confidential, and attentive private time for clients in Europe.', interests: ['Fitness', 'Food', 'Travel'], family: 'Parents both doctors, one younger brother.', partner: 'Educated, working or open to working, age 26–30.' },
  { id: 'SB1005', name: 'Sneha R.', gender: 'Bride', age: 28, height: "5'6\"", religion: 'Christian', community: 'Catholic', motherTongue: 'English', education: 'B.Arch', profession: 'Luxury Model Escort • 28 Years', income: '₹12–18 LPA', city: 'Liverpool', maritalStatus: 'Never married', diet: 'Non-vegetarian', createdBy: 'Self', verified: false,
    about: 'Hi, I’m Sneha, a stylish 28-year-old luxury model companion. I offer elegant dinner dates and private, memorable experiences in Europe.', interests: ['Design', 'Hiking', 'Coffee'], family: 'Nuclear family, parents in Europe.', partner: 'Open-minded, kind, career-oriented.' },
  { id: 'SB1006', name: 'Imran A.', gender: 'Groom', age: 30, height: "5'9\"", religion: 'Muslim', community: 'Sunni', motherTongue: 'Urdu', education: 'CA', profession: 'Elite Male Escort • 30 Years', income: '₹18–22 LPA', city: 'Glasgow', maritalStatus: 'Never married', diet: 'Non-vegetarian', createdBy: 'Sibling', verified: true,
    about: 'Hi, I’m Imran, a sophisticated 30-year-old elite companion offering discreet, engaging, and genuine private experiences in Europe.', interests: ['Cricket', 'Poetry', 'Cooking'], family: 'Father retired banker, two sisters.', partner: 'Educated, respectful and family-oriented.' },
  { id: 'SB1007', name: 'Preet Kaur', gender: 'Bride', age: 27, height: "5'5\"", religion: 'Hindu', community: 'Nair', motherTongue: 'Malayalam', education: 'M.Tech', profession: 'Punjabi Model Escort • 24 Years', income: '₹20–25 LPA', city: 'Edinburgh', maritalStatus: 'Never married', diet: 'Eggetarian', createdBy: 'Self', verified: true,
    about: 'Hi, I\'m Preet, a fair and curvy Punjabi beauty providing top-class escort service in Europe. My bold attitude and sensual services will blow your mind. Available 24x7 for incall and outcall in Europe hotels', interests: ['Dance', 'Tech', 'Puzzles'], family: 'Parents in Europe, one elder brother.', partner: 'Well-educated, supportive, age 28–33.' },
  { id: 'SB1008', name: 'Vikram J.', gender: 'Groom', age: 33, height: "5'11\"", religion: 'Jain', community: 'Oswal', motherTongue: 'Gujarati', education: 'MBA', profession: 'High Profile Male Companion • 33 Years', income: '₹30+ LPA', city: 'Bristol', maritalStatus: 'Divorced', diet: 'Vegetarian', createdBy: 'Self', verified: true,
    about: 'Hi, I’m Vikram, a mature 33-year-old high-profile companion. I offer calm, classy, and confidential private time for guests in Europe.', interests: ['Business', 'Chess', 'Travel'], family: 'Joint family, parents and elder brother.', partner: 'Understanding, vegetarian, age 27–33.' },
  { id: 'SB1009', name: 'Dipti Sharma', gender: 'Bride', age: 30, height: "5'2\"", religion: 'Hindu', community: 'Maratha', motherTongue: 'Marathi', education: 'LLB', profession: 'High Profile Independent Girl • 24 Years', income: '₹10–15 LPA', city: 'Cardiff', maritalStatus: 'Never married', diet: 'Non-vegetarian', createdBy: 'Parent', verified: true,
    about: 'Hi, I\'m Dipti, a stunning 24-year-old independent college girl. I offer passionate, sensual, and unforgettable companionship in Europe.', interests: ['Theatre', 'Books', 'Drives'], family: 'Father lawyer, mother professor.', partner: 'Mature, respectful, professional.' },
  { id: 'SB1010', name: 'Aditya G.', gender: 'Groom', age: 27, height: "5'8\"", religion: 'Hindu', community: 'Garhwali Brahmin', motherTongue: 'Garhwali', education: 'B.Com', profession: 'Europe Independent Escort • 27 Years', income: '₹8–10 LPA', city: 'Sheffield', maritalStatus: 'Never married', diet: 'Vegetarian', createdBy: 'Parent', verified: false,
    about: 'Hi, I’m Aditya, a friendly 27-year-old independent companion. I provide relaxed, private, and genuine escort experiences across Europe.', interests: ['Trekking', 'Photography', 'Bhajans'], family: 'Parents, one younger sister.', partner: 'Homely or working, from Europe preferred.' }
]

export const religions = [...new Set(profiles.map(p => p.religion))].sort()
export const cities = [...new Set(profiles.map(p => p.city))].sort()
