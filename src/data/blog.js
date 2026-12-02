/**
 * Blog articles.
 *
 * All initial articles are marked `review: 'pending'` – they must be reviewed
 * by a dentist before publication. When reviewed, set:
 *   review: { by: 'Dr …, BDS', date: 'YYYY-MM-DD' }
 *   status: 'published'
 * Draft articles are only visible when VITE_SHOW_DRAFTS=true.
 *
 * Body blocks: { h: 'Heading' } | { p: 'Paragraph' } | { ul: ['item', …] } | { note: 'Callout' }
 */
import clinic from '../config/clinic.js';

const AUTHOR = { name: 'Dr Allwyn Dental – Clinical Team', role: 'Content prepared for clinical review' };
const DATE = '2026-12-02';

const posts = [
  {
    slug: 'clear-aligners-vs-traditional-braces',
    title: 'Clear Aligners vs Traditional Braces: Which Is Right for You?',
    excerpt: 'Both clear aligners and braces can straighten teeth. Here is how they differ in appearance, comfort, daily care and suitability.',
    category: 'Orthodontics',
    image: 'clear-aligner',
    readMins: 5,
    related: ['clear-aligners', 'metal-braces'],
    body: [
      { p: 'If you are thinking about straightening your teeth, you have probably heard of both clear aligners and fixed braces. Both are proven ways to move teeth, but they work differently and suit different people and problems.' },
      { h: 'How clear aligners work' },
      { p: 'Clear aligners are a series of custom-made transparent trays. Each set moves the teeth a small amount. They are generally removed before eating and drinking anything other than water, and they need to be worn for most of the day – commonly around 20 to 22 hours.' },
      { h: 'How traditional braces work' },
      { p: 'Fixed braces use small brackets bonded to the teeth and a wire that is adjusted at regular visits. Because they are fixed, they work continuously without relying on you to wear them.' },
      { h: 'Key differences' },
      { ul: [
        'Appearance: aligners are less noticeable; ceramic braces are a less visible fixed option.',
        'Eating: aligners are removed for meals; with braces you need to avoid hard and sticky foods.',
        'Cleaning: aligners make brushing and flossing easier; braces need extra care around brackets.',
        'Discipline: aligners only work when worn as instructed; braces do not depend on wear time.',
        'Complexity: some complex bite problems are better suited to fixed braces.',
      ] },
      { h: 'Which is right for me?' },
      { p: 'The best option depends on your teeth, bite, lifestyle and preferences. Suitability and treatment duration can only be confirmed after a professional orthodontic assessment, which may include photographs, X-rays and a scan.' },
      { note: 'Whichever option you choose, retainers are essential afterwards to help keep teeth in their new position.' },
    ],
  },
  {
    slug: 'how-to-maintain-healthy-teeth-and-gums',
    title: 'How to Maintain Healthy Teeth and Gums',
    excerpt: 'Simple daily habits make the biggest difference to your oral health. A practical guide to brushing, cleaning between teeth and diet.',
    category: 'Oral Hygiene',
    image: 'toothbrushes',
    readMins: 4,
    related: ['teeth-cleaning-scaling', 'preventive-dentistry'],
    body: [
      { p: 'Most tooth decay and gum disease can be prevented with consistent daily care and regular dental visits. Here are the habits that matter most.' },
      { h: 'Brush twice a day, properly' },
      { ul: ['Use a soft-bristled brush and a fluoride toothpaste.', 'Brush for about two minutes, covering every surface.', 'Angle the bristles towards the gum line and use gentle, small movements.', 'Spit out after brushing but avoid rinsing immediately, so the fluoride keeps working.'] },
      { h: 'Clean between your teeth daily' },
      { p: 'A toothbrush cannot reach between teeth. Use dental floss or interdental brushes once a day. Your dentist or hygienist can show you the right size and technique.' },
      { h: 'Watch how often you have sugar' },
      { p: 'It is the frequency of sugar, not just the amount, that drives decay. Keep sweets and sweetened drinks to mealtimes where possible, and choose water between meals.' },
      { h: 'Avoid tobacco and areca nut' },
      { p: 'Smoking, chewing tobacco, gutka and areca nut increase the risk of gum disease, staining and oral cancer. Stopping is one of the best things you can do for your mouth.' },
      { h: 'Visit your dentist regularly' },
      { p: 'Check-ups and professional cleaning help catch problems early, when treatment is usually simpler.' },
    ],
  },
  {
    slug: 'when-do-you-need-root-canal-treatment',
    title: 'When Do You Need Root Canal Treatment?',
    excerpt: 'Root canal treatment can save a tooth with infected or inflamed pulp. Learn the common warning signs and what treatment involves.',
    category: 'Restorative',
    image: 'xray-review',
    readMins: 4,
    related: ['root-canal-treatment', 'dental-crowns'],
    body: [
      { p: 'Inside every tooth is the pulp – soft tissue containing nerves and blood vessels. When the pulp becomes inflamed or infected, usually from deep decay, a crack or an injury, root canal treatment may be needed to save the tooth.' },
      { h: 'Common signs' },
      { ul: ['Pain to hot or cold that lingers after the stimulus is removed', 'Throbbing toothache, sometimes worse at night', 'Pain when biting or chewing', 'Swelling or a small pimple on the gum', 'A tooth that has darkened'] },
      { p: 'Some infected teeth cause no symptoms at all and are found on an X-ray during a routine check-up.' },
      { h: 'What happens during treatment' },
      { p: 'Under local anaesthetic, the dentist removes the infected pulp, cleans and disinfects the root canals, and seals them. Many back teeth then need a crown to protect them.' },
      { h: 'Is it painful?' },
      { p: 'Treatment is carried out with local anaesthetic, and many people find it similar to having a filling. Some tenderness for a few days afterwards is common.' },
      { note: 'Antibiotics alone do not cure a tooth infection. If you have tooth pain or swelling, please have it checked by a dentist.' },
    ],
  },
  {
    slug: 'dental-implants-benefits-and-limitations',
    title: 'Dental Implants: Benefits and Limitations',
    excerpt: 'Implants are a popular way to replace missing teeth. Here is a balanced look at what they offer and what to consider.',
    category: 'Implants',
    image: 'digital-scan',
    readMins: 5,
    related: ['single-tooth-implant', 'dental-bridges'],
    body: [
      { p: 'A dental implant is an artificial root placed in the jawbone to support a crown, bridge or denture. For many people it is an excellent option, but it is not right for everyone.' },
      { h: 'Potential benefits' },
      { ul: ['Neighbouring teeth do not need to be prepared, unlike a conventional bridge', 'Can feel and function much like a natural tooth', 'Helps preserve the jawbone where a tooth is missing', 'Can stabilise loose dentures'] },
      { h: 'Limitations and considerations' },
      { ul: ['Requires minor surgery and a healing period of several months', 'Adequate bone is needed; some people need bone grafting first', 'Smoking and uncontrolled diabetes increase the risk of failure', 'Implants need careful daily cleaning and regular professional maintenance', 'Cost is usually higher than some alternatives'] },
      { h: 'Am I a candidate?' },
      { p: 'A thorough assessment, including X-rays or 3D imaging, helps determine whether implants are suitable. Your dentist should also explain alternatives such as bridges and dentures.' },
    ],
  },
  {
    slug: 'how-often-should-you-get-teeth-cleaned',
    title: 'How Often Should You Get Your Teeth Cleaned?',
    excerpt: 'Professional cleaning removes tartar that brushing cannot. How often you need it depends on your gums and habits.',
    category: 'Oral Hygiene',
    image: 'dental-exam',
    readMins: 3,
    related: ['teeth-cleaning-scaling', 'gum-disease-treatment'],
    body: [
      { p: 'Even with good brushing, plaque can harden into tartar (calculus), especially along the gum line. Tartar can only be removed professionally.' },
      { h: 'A general guide' },
      { p: 'Many people benefit from professional cleaning every six months. Some people need it more often – for example those with gum disease, diabetes, braces or a tendency to build up tartar quickly. Others with excellent gum health may need it less often.' },
      { h: 'Signs you may need a cleaning' },
      { ul: ['Bleeding gums when brushing', 'Visible yellow or brown deposits', 'Persistent bad breath', 'Rough feeling on the inside of the lower front teeth'] },
      { note: 'Your dentist will recommend a cleaning interval based on your individual risk.' },
    ],
  },
  {
    slug: 'how-to-take-care-of-childrens-teeth',
    title: "How to Take Care of Children's Teeth",
    excerpt: 'From the first tooth to the teenage years – practical tips for parents to help children keep healthy smiles.',
    category: 'Children',
    image: 'toothbrushes',
    readMins: 4,
    related: ['childrens-dental-check-up', 'fluoride-treatment'],
    body: [
      { p: 'Healthy habits started early can last a lifetime. Milk teeth matter: they help children chew, speak and hold space for adult teeth.' },
      { h: 'Babies and toddlers' },
      { ul: ['Wipe gums with a clean, soft cloth before teeth appear.', 'Start brushing as soon as the first tooth appears, using a smear of fluoride toothpaste.', 'Avoid putting a child to sleep with a bottle of milk or juice.'] },
      { h: 'Young children' },
      { ul: ['Use a pea-sized amount of fluoride toothpaste from around age three.', 'Help or supervise brushing until about age seven or eight.', 'Keep sweets and sugary drinks to mealtimes.'] },
      { h: 'Older children and teens' },
      { ul: ['Encourage cleaning between teeth.', 'Ask about sealants for newly erupted molars.', 'Use a mouthguard for contact sports.'] },
      { p: 'Regular check-ups help spot problems early and help children feel comfortable at the dentist.' },
    ],
  },
  {
    slug: 'causes-of-bleeding-gums',
    title: 'Causes of Bleeding Gums',
    excerpt: 'Bleeding gums are common but not normal. Learn the usual causes and when to see a dentist.',
    category: 'Gum Health',
    image: 'dentist-loupes',
    readMins: 3,
    related: ['bleeding-gums', 'gum-disease-treatment'],
    body: [
      { p: 'Seeing blood when you brush can be worrying. In most cases it is a sign of gum inflammation that can be treated.' },
      { h: 'Common causes' },
      { ul: ['Plaque build-up leading to gingivitis', 'Brushing too hard or using a hard brush', 'Starting to floss after a long break (usually settles within a week or two)', 'Hormonal changes such as pregnancy', 'Some medicines, including blood thinners', 'Less commonly, vitamin deficiencies or medical conditions'] },
      { h: 'What to do' },
      { p: 'Keep brushing gently but thoroughly and clean between your teeth. If bleeding continues for more than a week or two, book a check-up. If you also have unexplained bruising or bleeding elsewhere, see your doctor.' },
    ],
  },
  {
    slug: 'how-teeth-whitening-works',
    title: 'How Teeth Whitening Works',
    excerpt: 'What whitening can and cannot do, how professional whitening differs from shop products, and how to look after results.',
    category: 'Cosmetic',
    image: 'smile-portrait',
    readMins: 4,
    related: ['teeth-whitening', 'smile-makeover'],
    body: [
      { p: 'Teeth whitening uses a peroxide-based gel that breaks down stain molecules within the enamel, lightening the natural colour of teeth.' },
      { h: 'What whitening can do' },
      { p: 'It works best on yellowish discolouration from food, drink and ageing. It does not change the colour of fillings, crowns or veneers, and some types of staining respond less well.' },
      { h: 'Why dentist-supervised whitening?' },
      { p: 'A dentist will first check that your teeth and gums are healthy, protect your gums during treatment, and use products at appropriate concentrations.' },
      { h: 'Possible side effects' },
      { ul: ['Temporary sensitivity', 'Gum irritation', 'Uneven results if there are restorations'] },
      { h: 'Making results last' },
      { p: 'Limit tea, coffee and tobacco, keep up good oral hygiene, and ask your dentist about touch-up options.' },
    ],
  },
  {
    slug: 'how-to-correct-gaps-between-teeth',
    title: 'How to Correct Gaps Between Teeth',
    excerpt: 'Gaps can be closed in several ways. The right option depends on why the gap is there.',
    category: 'Orthodontics',
    image: 'smile-portrait',
    readMins: 3,
    related: ['teeth-gap-correction', 'dental-bonding'],
    body: [
      { p: 'Gaps between teeth – called diastema – are common. Some people are happy with them; others prefer to close them.' },
      { h: 'Why gaps happen' },
      { ul: ['Teeth that are small relative to the jaw', 'A large lip attachment (frenum)', 'Missing teeth', 'Gum disease causing teeth to drift', 'Habits such as tongue thrusting'] },
      { h: 'Ways to close a gap' },
      { ul: ['Clear aligners or braces to move teeth together', 'Composite bonding to add width to teeth', 'Veneers or crowns', 'An implant or bridge where a tooth is missing'] },
      { note: 'Gum health is always checked first – gaps caused by gum disease need gum treatment before cosmetic correction.' },
    ],
  },
  {
    slug: 'what-to-do-during-a-dental-emergency',
    title: 'What to Do During a Dental Emergency',
    excerpt: 'Toothache, swelling, a broken or knocked-out tooth – practical first steps and when to go to hospital.',
    category: 'Emergencies',
    image: 'dentist-mirror',
    readMins: 4,
    related: ['emergency-dental-care', 'root-canal-treatment'],
    body: [
      { note: 'Go to the nearest hospital emergency department immediately if you have swelling affecting breathing or swallowing, swelling spreading to the eye or neck, uncontrolled bleeding, high fever, or a head or facial injury.' },
      { h: 'Severe toothache' },
      { p: 'Rinse with warm water, gently floss to remove trapped food, and take over-the-counter pain relief as directed on the pack if it is safe for you. Do not place aspirin on the gum. Contact the clinic for an appointment.' },
      { h: 'Knocked-out permanent tooth' },
      { ul: ['Pick it up by the crown, not the root.', 'If dirty, rinse briefly with milk or clean water – do not scrub.', 'Try to put it back in the socket and bite on a clean cloth.', 'If not possible, keep it in milk and seek care immediately – time matters.'] },
      { h: 'Broken tooth' },
      { p: 'Rinse your mouth, keep any pieces, and use a cold compress on the cheek for swelling. Contact the clinic.' },
      { h: 'Lost filling or crown' },
      { p: 'Keep the crown safe and avoid chewing on that side. Contact the clinic to have it checked and re-fitted if possible.' },
    ],
  },
];

export const blogPosts = posts.map((p) => ({
  status: 'draft',
  review: 'pending',
  author: AUTHOR,
  date: DATE,
  ...p,
  path: `/blog/${p.slug}`,
}));

export const isPostVisible = (p) => p && (p.status === 'published' || clinic.showDrafts);
export const visiblePosts = () => blogPosts.filter(isPostVisible);
export const postBySlug = (slug) => blogPosts.find((p) => p.slug === slug);
export const blogCategories = () => [...new Set(visiblePosts().map((p) => p.category))];
