/**
 * Doctor profiles.
 *
 * Replace the placeholder below with real, verified details supplied by the
 * clinic. Set `status: 'published'` once a profile has been confirmed.
 * Draft profiles are only shown when VITE_SHOW_DRAFTS=true.
 * Put photos in /public/images/doctors/ and reference them in `photo`.
 */
export const doctors = [
  {
    id: 'doctor-1',
    status: 'draft',
    name: '[Doctor full name – to be provided]',
    designation: '[Designation – e.g. Chief Dental Surgeon]',
    qualifications: '[Dental qualifications – e.g. BDS, MDS]',
    specialisation: '[Specialisation]',
    experience: '[Professional experience – as confirmed by the doctor]',
    registration: '[Dental Council registration number]',
    languages: ['[Languages spoken]'],
    availability: '[Consultation days and times]',
    photo: null,
    bio: '[Short professional biography – to be provided and approved by the doctor]',
  },
  {
    id: 'doctor-2',
    status: 'draft',
    name: '[Associate dentist name – to be provided]',
    designation: '[Designation]',
    qualifications: '[Qualifications]',
    specialisation: '[Specialisation]',
    experience: '[Experience]',
    registration: '[Registration number]',
    languages: ['[Languages spoken]'],
    availability: '[Consultation availability]',
    photo: null,
    bio: '[Short professional biography]',
  },
];
