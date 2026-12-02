/**
 * Patient information pages (English + Tamil). Clinical instructions are
 * drafts pending the doctor's approval.
 * Sections: { h, hTa, p?, pTa?, items?, itemsTa? }
 */
export const infoPages = {
  'patient-information': {
    title: 'Patient Information',
    titleTa: 'நோயாளர் தகவல்',
    seo: 'Practical information for patients of DR ALLWYN DENTAL, Erode – appointments, what to bring, medical history, consent and visiting with children.',
    image: 'clinic-room',
    intro: 'Everything you need to know before visiting the clinic.',
    introTa: 'கிளினிக்கிற்கு வரும் முன் நீங்கள் தெரிந்துகொள்ள வேண்டியவை.',
    sections: [
      {
        h: 'Appointments', hTa: 'சந்திப்புகள்',
        items: ['Appointment requests made online or on WhatsApp are confirmed by the clinic team.', 'Please arrive about 10 minutes early for your first visit.', 'If you need to change or cancel, please let the clinic know as early as possible.'],
        itemsTa: ['ஆன்லைன் அல்லது வாட்ஸ்அப் மூலம் செய்யப்படும் சந்திப்பு கோரிக்கைகள் கிளினிக் குழுவால் உறுதிசெய்யப்படும்.', 'முதல் வருகைக்கு சுமார் 10 நிமிடங்கள் முன்னதாக வாருங்கள்.', 'மாற்ற அல்லது ரத்து செய்ய வேண்டுமெனில், முடிந்தவரை முன்கூட்டியே கிளினிக்கிற்குத் தெரிவியுங்கள்.'],
      },
      {
        h: 'What to bring', hTa: 'என்ன கொண்டு வர வேண்டும்',
        items: ['A list of all medicines you take, including blood thinners and supplements', 'Details of medical conditions such as diabetes, heart conditions or pregnancy', 'Any allergies, especially to medicines or latex', 'Previous dental X-rays, reports or prescriptions if available'],
        itemsTa: ['இரத்தம் உறைவதைத் தடுக்கும் மருந்துகள் உட்பட நீங்கள் எடுக்கும் அனைத்து மருந்துகளின் பட்டியல்', 'சர்க்கரை நோய், இதய நோய் அல்லது கர்ப்பம் போன்ற உடல்நல விவரங்கள்', 'மருந்துகள் அல்லது லேடெக்ஸ் ஒவ்வாமை இருந்தால் அதன் விவரம்', 'முந்தைய பல் எக்ஸ்-ரே, அறிக்கைகள் அல்லது மருந்துச் சீட்டுகள் இருந்தால்'],
      },
      {
        h: 'Your medical history matters', hTa: 'உங்கள் உடல்நல வரலாறு முக்கியம்',
        p: 'Some medical conditions and medicines affect dental treatment. Please tell the dentist about any changes to your health at every visit. This information is kept confidential.',
        pTa: 'சில உடல்நலப் பிரச்சனைகளும் மருந்துகளும் பல் சிகிச்சையைப் பாதிக்கலாம். ஒவ்வொரு வருகையிலும் உங்கள் உடல்நலத்தில் ஏற்பட்ட மாற்றங்களை பல் மருத்துவரிடம் தெரிவியுங்கள். இந்தத் தகவல் ரகசியமாக வைக்கப்படும்.',
      },
      {
        h: 'Consent and treatment plans', hTa: 'ஒப்புதல் மற்றும் சிகிச்சைத் திட்டம்',
        p: 'Before treatment, your dentist will explain the diagnosis, the options available, their benefits, risks and estimated costs. You are always free to ask questions, take time to decide, or seek a second opinion.',
        pTa: 'சிகிச்சைக்கு முன், பல் மருத்துவர் நோயறிதல், கிடைக்கும் வழிகள், அவற்றின் நன்மைகள், அபாயங்கள் மற்றும் மதிப்பிடப்பட்ட செலவுகளை விளக்குவார். கேள்விகள் கேட்கவும், முடிவெடுக்க நேரம் எடுக்கவும், இரண்டாவது கருத்து பெறவும் உங்களுக்கு எப்போதும் உரிமை உண்டு.',
      },
      {
        h: 'Children and accompanied patients', hTa: 'குழந்தைகள் மற்றும் உடன் வருபவர்கள்',
        p: 'Children under 18 should be accompanied by a parent or guardian, who will be asked to give consent for treatment.',
        pTa: '18 வயதுக்குட்பட்ட குழந்தைகள் பெற்றோர் அல்லது பாதுகாவலருடன் வர வேண்டும்; சிகிச்சைக்கான ஒப்புதலை அவர்களே வழங்க வேண்டும்.',
      },
    ],
  },
  'first-visit': {
    title: 'Your First Dental Visit',
    titleTa: 'உங்கள் முதல் பல் வருகை',
    seo: 'What to expect at your first visit to DR ALLWYN DENTAL, Erode – from medical history and examination to your personalised treatment plan.',
    image: 'clinic-bright',
    intro: 'Knowing what to expect can make your first visit more relaxed.',
    introTa: 'என்ன நடக்கும் என்று தெரிந்தால், உங்கள் முதல் வருகை நிம்மதியாக இருக்கும்.',
    steps: true,
    sections: [
      { h: 'Welcome and registration', hTa: 'வரவேற்பு மற்றும் பதிவு', p: 'You will be asked to complete a short form with your contact details and medical history.', pTa: 'உங்கள் தொடர்பு விவரங்கள் மற்றும் உடல்நல வரலாற்றுடன் ஒரு சிறிய படிவத்தை நிரப்பச் சொல்வார்கள்.' },
      { h: 'Conversation with your dentist', hTa: 'பல் மருத்துவருடன் உரையாடல்', p: 'Tell the dentist about any pain, concerns or goals for your smile. Let us know if you feel anxious.', pTa: 'வலி, கவலைகள் அல்லது உங்கள் புன்னகை குறித்த விருப்பங்களைச் சொல்லுங்கள். பதற்றமாக இருந்தால் எங்களிடம் தெரிவியுங்கள்.' },
      { h: 'Examination', hTa: 'பரிசோதனை', p: 'Your teeth, gums, bite and soft tissues are examined. X-rays are taken only if clinically needed.', pTa: 'உங்கள் பற்கள், ஈறுகள், கடி மற்றும் மென்திசுக்கள் பரிசோதிக்கப்படும். தேவைப்பட்டால் மட்டுமே எக்ஸ்-ரே எடுக்கப்படும்.' },
      { h: 'Findings and options', hTa: 'கண்டறிதல் மற்றும் வழிகள்', p: 'The dentist explains what they found and discusses your treatment options, including benefits, risks and estimated costs.', pTa: 'பல் மருத்துவர் கண்டறிந்ததை விளக்கி, நன்மைகள், அபாயங்கள் மற்றும் மதிப்பிடப்பட்ட செலவுகள் உட்பட சிகிச்சை வழிகளைப் பற்றிப் பேசுவார்.' },
      { h: 'Your plan', hTa: 'உங்கள் திட்டம்', p: 'Together you agree the next steps. Urgent problems are prioritised, and other care can often be planned over time.', pTa: 'அடுத்த படிகளை இணைந்து முடிவு செய்வீர்கள். அவசரப் பிரச்சனைகள் முன்னுரிமை பெறும்; மற்ற சிகிச்சைகளை காலப்போக்கில் திட்டமிடலாம்.' },
    ],
  },
  'post-treatment-care': {
    title: 'Post-Treatment Care',
    titleTa: 'சிகிச்சைக்குப் பின் பராமரிப்பு',
    seo: 'General aftercare advice after dental fillings, extractions, root canal treatment, cleaning, whitening, braces and aligners – DR ALLWYN DENTAL, Erode.',
    image: 'toothbrushes',
    intro: 'General guidance after common treatments. Always follow the specific instructions your dentist gives you.',
    introTa: 'பொதுவான சிகிச்சைகளுக்குப் பிறகான பொது வழிகாட்டுதல். உங்கள் பல் மருத்துவர் தரும் குறிப்பிட்ட அறிவுரைகளை எப்போதும் பின்பற்றுங்கள்.',
    sections: [
      {
        h: 'After a filling', hTa: 'ஃபில்லிங் செய்த பிறகு',
        items: ['Avoid chewing until numbness wears off, to prevent biting your cheek or tongue', 'Mild sensitivity for a few days is common', 'Contact the clinic if your bite feels high or uneven'],
        itemsTa: ['மரத்துப்போன உணர்வு நீங்கும் வரை மெல்லாதீர்கள் – கன்னம் அல்லது நாக்கைக் கடிப்பதைத் தவிர்க்க', 'சில நாட்கள் லேசான கூச்சம் இருப்பது இயல்பு', 'கடிக்கும்போது உயரமாக அல்லது சீரற்றதாக உணர்ந்தால் கிளினிக்கைத் தொடர்பு கொள்ளுங்கள்'],
      },
      {
        h: 'After a tooth extraction', hTa: 'பல் பிடுங்கிய பிறகு',
        items: ['Bite firmly on the gauze for 30–45 minutes', 'Do not rinse, spit forcefully, smoke or use a straw for 24 hours', 'Eat soft, cool foods and chew on the other side', 'From the next day, rinse gently with warm salt water after meals', 'Seek advice if bleeding is heavy or pain increases after 2–3 days'],
        itemsTa: ['30–45 நிமிடங்கள் பஞ்சை உறுதியாகக் கடித்துக் கொள்ளுங்கள்', '24 மணி நேரம் வாய் கொப்பளிக்கவோ, வேகமாகத் துப்பவோ, புகைபிடிக்கவோ, ஸ்ட்ரா பயன்படுத்தவோ கூடாது', 'மென்மையான, குளிர்ந்த உணவுகளை மறுபக்கம் மென்று சாப்பிடுங்கள்', 'மறுநாள் முதல் உணவுக்குப் பின் வெதுவெதுப்பான உப்பு நீரில் மெதுவாகக் கொப்பளியுங்கள்', 'அதிக இரத்தப்போக்கு அல்லது 2–3 நாட்களுக்குப் பிறகு வலி அதிகரித்தால் ஆலோசனை பெறுங்கள்'],
      },
      {
        h: 'After root canal treatment', hTa: 'வேர் சிகிச்சைக்குப் பிறகு',
        items: ['Tenderness for a few days is common', 'Avoid chewing hard foods on the tooth until it is permanently restored', 'Attend the appointment for your permanent filling or crown'],
        itemsTa: ['சில நாட்கள் லேசான வலி இருப்பது இயல்பு', 'நிரந்தரமாக சீரமைக்கப்படும் வரை அந்தப் பல்லில் கடினமான உணவுகளை மெல்லாதீர்கள்', 'நிரந்தர ஃபில்லிங் அல்லது கிரவுனுக்கான சந்திப்புக்கு தவறாமல் வாருங்கள்'],
      },
      {
        h: 'After cleaning or whitening', hTa: 'சுத்தம் அல்லது வெண்மையாக்கலுக்குப் பிறகு',
        items: ['Some sensitivity may occur and usually settles', 'After whitening, avoid tea, coffee and coloured foods for 48 hours', 'A sensitivity toothpaste may help if advised'],
        itemsTa: ['சிறிது கூச்சம் ஏற்படலாம்; பொதுவாக தானாகவே சரியாகும்', 'வெண்மையாக்கலுக்குப் பிறகு 48 மணி நேரம் டீ, காபி மற்றும் வண்ண உணவுகளைத் தவிருங்கள்', 'பரிந்துரைக்கப்பட்டால் கூச்ச நிவாரண பற்பசை உதவும்'],
      },
      {
        h: 'Braces and clear aligners', hTa: 'பிரேஸஸ் மற்றும் கிளியர் அலைனர்கள்',
        items: ['Clean teeth and appliances carefully after every meal', 'Remove aligners before eating and drinking anything other than water', 'Wear aligners and retainers exactly as instructed'],
        itemsTa: ['ஒவ்வொரு உணவுக்குப் பின்னும் பற்களையும் கருவிகளையும் கவனமாகச் சுத்தம் செய்யுங்கள்', 'தண்ணீர் தவிர எதையும் சாப்பிடும் அல்லது குடிக்கும் முன் அலைனர்களை அகற்றுங்கள்', 'அலைனர்கள் மற்றும் ரிடெய்னர்களை அறிவுறுத்தியபடியே அணியுங்கள்'],
      },
    ],
  },
  'dental-emergency': {
    title: 'Dental Emergency Information',
    titleTa: 'பல் அவசரநிலை தகவல்',
    seo: 'What to do in a dental emergency – toothache, swelling, knocked-out or broken teeth – and when to go to hospital. DR ALLWYN DENTAL, Erode.',
    image: 'dentist-loupes',
    intro: 'First steps for common dental emergencies, and when to seek hospital care.',
    introTa: 'பொதுவான பல் அவசரநிலைகளுக்கான முதல் படிகள் மற்றும் மருத்துவமனைக்கு எப்போது செல்ல வேண்டும்.',
    alert: 'Go to the nearest hospital emergency department or call 108 immediately if you have swelling affecting breathing or swallowing, swelling spreading to the eye or neck, uncontrolled bleeding, high fever, or a head or facial injury.',
    alertTa: 'சுவாசம் அல்லது விழுங்குவதைப் பாதிக்கும் வீக்கம், கண் அல்லது கழுத்து வரை பரவும் வீக்கம், கட்டுப்படுத்த முடியாத இரத்தப்போக்கு, அதிக காய்ச்சல், அல்லது தலை/முகக் காயம் இருந்தால் உடனடியாக அருகிலுள்ள மருத்துவமனை அவசரப் பிரிவுக்குச் செல்லுங்கள் அல்லது 108-ஐ அழையுங்கள்.',
    sections: [
      {
        h: 'Severe toothache', hTa: 'கடுமையான பல் வலி',
        items: ['Rinse with warm water and gently floss to remove trapped food', 'Take over-the-counter pain relief only as directed and if safe for you', 'Do not place aspirin or tablets on the gum', 'Contact the clinic for an appointment'],
        itemsTa: ['வெதுவெதுப்பான நீரில் கொப்பளித்து, சிக்கிய உணவை மெதுவாக அகற்றுங்கள்', 'உங்களுக்குப் பாதுகாப்பானது என்றால் மட்டுமே, அறிவுறுத்தியபடி வலி நிவாரணி எடுக்கவும்', 'ஈறுகளின் மீது ஆஸ்பிரின் அல்லது மாத்திரைகளை வைக்காதீர்கள்', 'சந்திப்புக்கு கிளினிக்கைத் தொடர்பு கொள்ளுங்கள்'],
      },
      {
        h: 'Knocked-out permanent tooth', hTa: 'விழுந்த நிரந்தரப் பல்',
        items: ['Hold the tooth by the crown – not the root', 'If dirty, rinse briefly in milk or clean water; do not scrub', 'Try to place it back in the socket and bite on a clean cloth', 'If not possible, keep it in milk and seek dental care immediately'],
        itemsTa: ['பல்லின் மேல் பகுதியைப் பிடியுங்கள் – வேரைத் தொடாதீர்கள்', 'அழுக்காக இருந்தால் பால் அல்லது சுத்தமான நீரில் சிறிது கழுவுங்கள்; தேய்க்காதீர்கள்', 'அதன் இடத்தில் மீண்டும் வைத்து சுத்தமான துணியைக் கடித்துக் கொள்ள முயலுங்கள்', 'முடியாவிட்டால் பாலில் வைத்து உடனடியாக பல் மருத்துவரை அணுகுங்கள்'],
      },
      {
        h: 'Broken or chipped tooth', hTa: 'உடைந்த அல்லது சிதைந்த பல்',
        items: ['Rinse your mouth and keep any broken pieces', 'Use a cold compress on the cheek to reduce swelling', 'Contact the clinic as soon as possible'],
        itemsTa: ['வாயைக் கொப்பளித்து, உடைந்த துண்டுகளை வைத்துக் கொள்ளுங்கள்', 'வீக்கத்தைக் குறைக்க கன்னத்தில் குளிர் ஒத்தடம் கொடுங்கள்', 'விரைவில் கிளினிக்கைத் தொடர்பு கொள்ளுங்கள்'],
      },
      {
        h: 'Swelling or abscess', hTa: 'வீக்கம் அல்லது சீழ்க்கட்டி',
        items: ['Do not apply heat to the face', 'Contact the clinic promptly – infections need treatment of the cause', 'Seek hospital care urgently if swelling spreads or you feel unwell'],
        itemsTa: ['முகத்தில் சூடு ஒத்தடம் கொடுக்காதீர்கள்', 'உடனடியாக கிளினிக்கைத் தொடர்பு கொள்ளுங்கள் – தொற்றுக்கு மூலகாரணத்திற்கான சிகிச்சை தேவை', 'வீக்கம் பரவினால் அல்லது உடல்நிலை சரியில்லை என்றால் உடனடியாக மருத்துவமனைக்குச் செல்லுங்கள்'],
      },
    ],
  },
};
