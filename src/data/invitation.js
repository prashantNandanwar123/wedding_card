// ===== EDIT ONLY THIS FILE =====
// Any empty field ('' or []) is hidden automatically.
// Names, birth details, education, family and phone numbers come from the two biodatas.
// Wedding date / venue / events were NOT in the biodatas: fill them in below.

const invitation = {
  blessing: 'परमात्मा एक', // from the groom's biodata header

  wedding: {
    date: '',        // e.g. '2027-02-14T11:30:00' (enables the countdown)
    venue: '',       // e.g. 'Hall name, City'
    address: '',
    mapLink: '',     // Google Maps link
    events: [        // e.g. { name: 'Engagement', date: '2027-02-13', time: '6:00 PM', place: '...' }
    ],
  },

  groom: {
    role: 'The Groom',
    name: 'Prashant Nandanwar', first: 'Prashant', nameLocal: 'प्रशांत नंदनवार',
    dob: '1998-06-03', birthPlace: 'Mandhal (मांढळ)',
    religion: 'Hindu', community: 'Halba / Koshti (हलबा / कोष्टी)',
    height: '5 ft 4 in', weight: '', complexion: '',
    education: 'BE (Mechanical Engineering)', occupation: 'Software Developer', income: '₹6.5 Lakh per annum',
    address: 'Masal Road, near Sant Gadge Baba Statue, Mandhal, Bhagadi 441803 (मासळ रोड, संत गाडगेबाबा पुतळ्या जवळ, मांढळ, भागडी ४४१८०३)',
    phones: ['8390535956', '8380869432'],
    photos: ['/images/groom-1.jpeg', '/images/groom-2.jpeg', '/images/groom-3.jpeg'],
    pdf: '/groom-biodata.pdf',
    family: {
      father: 'Khushal Sahadev Nandanwar (खुशाल सहादेव नंदनवार)',
      fatherWork: 'Farmer / Agriculture (फार्मर / खेती)',
      mother: 'Sangita Khushal Nandanwar (संगीता खुशाल नंदनवार)',
      brother: '1 brother, unmarried. Runs a Cosmetic and General Store',
      sister: '1 sister, married',
      maternal: 'Gajanan Hedau (गजानन हेडाऊ), 9527646158',
    },
  },

  bride: {
    role: 'The Bride',
    name: 'Pratiksha Hedau', first: 'Pratiksha', nameLocal: '',
    fullName: 'Pratiksha Ganesh Hedau',
    dob: '2004-03-09', birthPlace: 'Chandrapur',
    religion: '', community: 'Koshti (SBC)',
    height: '5 ft 2 in', weight: '47 kg', complexion: 'Fair',
    education: 'B.C.C.A. (Graduate)', occupation: 'Computer', income: '',
    address: 'Anchaleshwar Ward, Adarsh Vidyarthi Chowk, Chandrapur',
    phones: ['9637957054'],
    photos: ['/images/bride-1.jpg', '/images/bride-2.jpg', '/images/bride-3.jpg', '/images/bride-4.jpg'],
    pdf: '/bride-biodata.pdf',
    family: {
      father: 'Ganesh Shalikram Hedau',
      fatherWork: 'Welding work shop & general store',
      mother: 'Chandrakala Ganesh Hedau',
      brother: 'Anshul Ganesh Hedau',
      sister: 'Gunjan Ganesh Hedau',
      maternal: 'Bokde family (Mamekul)',
    },
  },

  countryCode: '91',
  quote: 'Two souls, two families, one beautiful beginning.',
}
export default invitation
