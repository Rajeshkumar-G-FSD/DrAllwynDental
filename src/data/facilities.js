/**
 * Clinic facilities & technology.
 * Set `verified: true` ONLY for equipment/facilities the clinic confirms it
 * actually has. Unverified items are shown only in review mode, with a badge.
 */
export const facilities = [
  { id: 'sterilisation', icon: 'ShieldCheck', verified: false, title: 'Sterilisation & infection control', titleTa: 'கிருமி நீக்கம் மற்றும் தொற்று கட்டுப்பாடு', text: 'Instrument sterilisation and infection-control protocols for every patient.', textTa: 'ஒவ்வொரு நோயாளிக்கும் கருவி கிருமி நீக்கம் மற்றும் தொற்று கட்டுப்பாட்டு நெறிமுறைகள்.' },
  { id: 'digital-xray', icon: 'ScanLine', verified: false, title: 'Digital X-rays', titleTa: 'டிஜிட்டல் எக்ஸ்-ரே', text: 'Digital radiography for clear images when X-rays are clinically needed.', textTa: 'தேவைப்படும்போது தெளிவான படங்களுக்கான டிஜிட்டல் எக்ஸ்-ரே.' },
  { id: 'intraoral-scanner', icon: 'Scan', verified: false, title: 'Intraoral scanning', titleTa: 'இன்ட்ராஓரல் ஸ்கேனிங்', text: 'Digital impressions for aligners, crowns and treatment planning.', textTa: 'அலைனர்கள், கிரவுன்கள் மற்றும் திட்டமிடலுக்கான டிஜிட்டல் அச்சுகள்.' },
  { id: 'rotary-endo', icon: 'Cog', verified: false, title: 'Rotary endodontics', titleTa: 'ரோட்டரி எண்டோடான்டிக்ஸ்', text: 'Rotary instruments for efficient root canal treatment.', textTa: 'திறமையான வேர் சிகிச்சைக்கான ரோட்டரி கருவிகள்.' },
  { id: 'intraoral-camera', icon: 'Camera', verified: false, title: 'Intraoral camera', titleTa: 'இன்ட்ராஓரல் கேமரா', text: 'See what the dentist sees, to understand your treatment options.', textTa: 'பல் மருத்துவர் பார்ப்பதை நீங்களும் பார்த்து, சிகிச்சையைப் புரிந்துகொள்ளுங்கள்.' },
  { id: 'comfort', icon: 'Armchair', verified: false, title: 'Comfortable treatment rooms', titleTa: 'வசதியான சிகிச்சை அறைகள்', text: 'Clean, calm treatment spaces designed around patient comfort.', textTa: 'நோயாளி வசதியை மையமாகக் கொண்ட சுத்தமான, அமைதியான சிகிச்சை இடங்கள்.' },
];
