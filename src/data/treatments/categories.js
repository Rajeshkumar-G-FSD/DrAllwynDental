/**
 * Treatment categories. `defaults` are merged into every treatment of the
 * category unless the treatment provides its own value.
 */
export const categories = [
  {
    id: 'general-dentistry',
    name: 'General Dentistry',
    nameTa: 'பொது பல் மருத்துவம்',
    icon: 'Stethoscope',
    image: 'dental-exam',
    summary: 'Routine check-ups, cleaning and everyday care to keep your teeth and gums healthy.',
    summaryTa: 'உங்கள் பற்களையும் ஈறுகளையும் ஆரோக்கியமாக வைத்திருக்க வழக்கமான பரிசோதனை, சுத்தம் மற்றும் தினசரி பராமரிப்பு.',
    defaults: {
      duration: 'Most general dental appointments take between 20 and 60 minutes. Your dentist will tell you if more than one visit is needed.',
      risks: [
        'Temporary sensitivity or mild gum tenderness after some procedures',
        'Existing problems may need further treatment once they are examined more closely',
        'Results depend on regular home care and follow-up visits',
      ],
      aftercare: [
        'Brush twice daily with a fluoride toothpaste and clean between teeth once a day',
        'Follow any specific instructions your dentist gives after your visit',
        'Contact the clinic if pain, swelling or bleeding does not settle',
      ],
    },
  },
  {
    id: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    nameTa: 'அழகியல் பல் மருத்துவம்',
    icon: 'Sparkles',
    image: 'smile-portrait',
    summary: 'Treatments that improve the colour, shape and harmony of your smile after a careful assessment.',
    summaryTa: 'கவனமான பரிசோதனைக்குப் பிறகு உங்கள் புன்னகையின் நிறம், வடிவம் மற்றும் தோற்றத்தை மேம்படுத்தும் சிகிச்சைகள்.',
    defaults: {
      duration: 'Cosmetic treatment can range from a single visit to several appointments over a few weeks, depending on the plan agreed with your dentist.',
      risks: [
        'Results vary from person to person and cannot be guaranteed',
        'Some treatments may cause temporary tooth sensitivity',
        'Restorations such as bonding or veneers may chip or stain over time and need maintenance or replacement',
      ],
      aftercare: [
        'Maintain excellent oral hygiene and attend regular check-ups',
        'Limit staining foods and drinks such as tea, coffee and tobacco',
        'Avoid biting hard objects such as nails, pens or ice',
      ],
    },
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    nameTa: 'பல் சீரமைப்பு சிகிச்சை',
    icon: 'AlignCenterHorizontal',
    image: 'clear-aligner',
    summary: 'Braces, clear aligners and retainers to gently move teeth into better alignment.',
    summaryTa: 'பற்களை மெதுவாக சரியான நிலைக்கு நகர்த்தும் பிரேஸஸ், கிளியர் அலைனர்கள் மற்றும் ரிடெய்னர்கள்.',
    defaults: {
      duration: 'Orthodontic treatment commonly takes several months to a few years. The expected duration is estimated only after a full orthodontic assessment.',
      risks: [
        'Temporary discomfort or pressure when treatment starts or is adjusted',
        'Increased risk of tooth decay and gum inflammation if teeth are not cleaned carefully',
        'Teeth can move back after treatment if retainers are not worn as advised',
        'Treatment time may be longer than estimated depending on how teeth respond',
      ],
      aftercare: [
        'Clean teeth and appliances thoroughly after every meal',
        'Attend all review appointments so progress can be monitored',
        'Wear retainers exactly as instructed once active treatment ends',
      ],
    },
  },
  {
    id: 'restorative-dentistry',
    name: 'Restorative Dentistry',
    nameTa: 'பல் மறுசீரமைப்பு சிகிச்சை',
    icon: 'ShieldPlus',
    image: 'xray-review',
    summary: 'Repairing and rebuilding damaged or missing teeth to restore comfort and function.',
    summaryTa: 'சேதமடைந்த அல்லது இழந்த பற்களை சரிசெய்து, வசதியையும் செயல்பாட்டையும் மீட்டெடுக்கும் சிகிச்சைகள்.',
    defaults: {
      duration: 'Restorative treatment may be completed in one visit or may need two or more appointments, particularly when a laboratory-made crown or bridge is involved.',
      risks: [
        'Temporary sensitivity after treatment',
        'Restorations can wear, chip or loosen over time and may need replacement',
        'Some teeth may need further treatment if damage is more extensive than first seen',
      ],
      aftercare: [
        'Avoid chewing on the treated area until any numbness has fully worn off',
        'Keep the area clean and continue regular brushing and flossing',
        'Attend follow-up and routine check-up visits',
      ],
    },
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    nameTa: 'பல் இம்ப்ளாண்ட்',
    icon: 'Anchor',
    image: 'digital-scan',
    summary: 'A long-term option to replace missing teeth, planned after careful clinical and X-ray assessment.',
    summaryTa: 'கவனமான மருத்துவ மற்றும் எக்ஸ்-ரே பரிசோதனைக்குப் பிறகு திட்டமிடப்படும், இழந்த பற்களுக்கான நீண்டகால மாற்று வழி.',
    defaults: {
      duration: 'Implant treatment usually takes several months from planning to the final tooth, because the implant needs time to bond with the jawbone. Some cases need bone grafting first.',
      risks: [
        'As with any surgery: swelling, bruising, discomfort and a small risk of infection',
        'An implant may fail to integrate with the bone and need to be removed or replaced',
        'Rarely, nerve, sinus or adjacent-tooth complications',
        'Smoking, uncontrolled diabetes and poor oral hygiene increase the risk of failure',
      ],
      aftercare: [
        'Follow the post-operative instructions given on the day of surgery',
        'Eat soft foods and avoid chewing on the surgical area initially',
        'Clean around implants carefully every day and attend regular reviews',
        'Avoid smoking, which significantly affects healing',
      ],
    },
  },
  {
    id: 'paediatric-dentistry',
    name: 'Paediatric Dentistry',
    nameTa: 'குழந்தைகள் பல் மருத்துவம்',
    icon: 'Baby',
    image: 'toothbrushes',
    summary: 'Gentle, preventive dental care to help children build healthy habits from an early age.',
    summaryTa: 'சிறு வயதிலிருந்தே ஆரோக்கியமான பழக்கங்களை வளர்க்க உதவும் மென்மையான, தடுப்பு பல் பராமரிப்பு.',
    defaults: {
      duration: 'Most children’s appointments are kept short, typically 15 to 45 minutes, to help children stay comfortable.',
      risks: [
        'Some children may feel anxious; the dental team will go at a pace that suits your child',
        'Preventive treatments reduce, but do not completely remove, the risk of decay',
      ],
      aftercare: [
        'Help or supervise brushing until your child can brush well on their own',
        'Limit sugary snacks and drinks, especially between meals and at bedtime',
        'Bring your child for regular check-ups as advised by the dentist',
      ],
    },
  },
  {
    id: 'gum-treatments',
    name: 'Gum Treatments',
    nameTa: 'ஈறு சிகிச்சைகள்',
    icon: 'HeartPulse',
    image: 'dentist-loupes',
    summary: 'Diagnosis and care for bleeding, swollen or receding gums and gum disease.',
    summaryTa: 'இரத்தம் வரும், வீங்கிய அல்லது பின்வாங்கும் ஈறுகள் மற்றும் ஈறு நோய்க்கான பரிசோதனை மற்றும் சிகிச்சை.',
    defaults: {
      duration: 'Gum treatment is often carried out over one to several visits, followed by review appointments to check how the gums are responding.',
      risks: [
        'Temporary sensitivity and gum tenderness after deep cleaning',
        'Gums may shrink slightly as inflammation reduces, which can make teeth look longer',
        'Gum disease can return without good home care and regular maintenance',
      ],
      aftercare: [
        'Brush gently but thoroughly along the gum line twice daily',
        'Clean between teeth daily using floss or interdental brushes',
        'Attend maintenance cleaning visits as recommended',
        'Stopping smoking greatly improves gum healing',
      ],
    },
  },
  {
    id: 'oral-surgery',
    name: 'Oral Surgery',
    nameTa: 'வாய் அறுவை சிகிச்சை',
    icon: 'Scissors',
    image: 'dentist-mirror',
    summary: 'Wisdom tooth removal, surgical extractions and minor oral surgical procedures.',
    summaryTa: 'ஞானப் பல் அகற்றுதல், அறுவை சிகிச்சை மூலம் பல் பிடுங்குதல் மற்றும் சிறிய வாய் அறுவை சிகிச்சைகள்.',
    defaults: {
      duration: 'Most minor oral surgery procedures take 30 to 90 minutes. Initial healing usually takes one to two weeks, although this varies.',
      risks: [
        'Pain, swelling, bruising and limited mouth opening for a few days',
        'Bleeding, infection or dry socket',
        'Rarely, temporary or long-lasting numbness of the lip, chin or tongue',
        'Your dentist will explain the risks that apply to your specific case before treatment',
      ],
      aftercare: [
        'Bite on the gauze provided and avoid rinsing for the first 24 hours',
        'Do not smoke, spit forcefully or drink through a straw for the first few days',
        'Eat soft, cool foods and keep to the medication advice you are given',
        'Seek urgent advice for heavy bleeding, increasing swelling, fever or difficulty swallowing',
      ],
    },
  },
  {
    id: 'additional-services',
    name: 'Additional Dental Services',
    nameTa: 'பிற பல் சேவைகள்',
    icon: 'PlusCircle',
    image: 'denture-model',
    summary: 'Dentures, night guards, sensitivity care and urgent dental help.',
    summaryTa: 'பல் செட், இரவு காப்பு, பல் கூச்ச சிகிச்சை மற்றும் அவசர பல் உதவி.',
    defaults: {
      duration: 'Duration depends on the service. Your dentist will explain the number of visits needed after examining you.',
      risks: [
        'Some appliances take time to get used to and may need adjustment',
        'Underlying causes may need additional investigation or treatment',
      ],
      aftercare: [
        'Follow the cleaning and care instructions given for your appliance',
        'Attend review appointments so fit and comfort can be checked',
        'Contact the clinic if discomfort continues or worsens',
      ],
    },
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));
