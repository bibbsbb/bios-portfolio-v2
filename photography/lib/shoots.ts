export const SHOOT_TYPES = [
  'Wedding',
  'Engagement',
  'Family or maternity',
  'Boudoir',
  'Portrait or branding',
  'Corporate headshots',
  'Fashion or editorial',
  'Aerial',
  'Event or party',
  'Product',
  'Real estate',
  'School',
  'Video',
  'Something else',
];

type GuideLink = { href: string; label: string };

/** What someone gets after booking, on the page and in the email. `light` is for shoots that follow the sun. */
export type After = { key: string; light?: string; todo: string[]; guide: GuideLink; also?: GuideLink };

export const AFTER: Record<string, After> = {
  Wedding: {
    key: 'wedding',
    light: 'Keep 20 minutes before sunset for the two of you.',
    todo: ['List the family groups you want photographed, by name.', 'Ask your venue what time you can get in.', 'Save ten photos you love, from anywhere.'],
    guide: { href: '/guides/wedding-day-photo-timeline/', label: 'Plan your photo timeline' },
  },
  Engagement: {
    key: 'engagement',
    light: 'Outdoors, we would start with the soft light.',
    todo: ['Pick a place that means something to you both.', 'Choose two outfits each, in solid colors.', 'Decide whether the dog is coming.'],
    guide: { href: '/blog/an-engagement-session-guide-for-couples-from-outfits-to-poses/', label: 'Read the engagement guide' },
  },
  'Family or maternity': {
    key: 'family',
    light: 'Outdoors, we would start with the soft light.',
    todo: ['Pick one outfit first, then build the rest around it.', 'Think of a place where you already feel at home.', 'Note anything we should plan around, like naps or a due date.'],
    guide: { href: '/guides/what-to-wear-for-family-photos/', label: 'Family photo guide' },
    also: { href: '/guides/maternity-photo-guide/', label: 'Maternity photo guide' },
  },
  Boudoir: {
    key: 'other',
    todo: ['Save a few photos that feel like you.', 'Write down anything I should know before we talk.', 'Pick two or three things you love wearing.'],
    // Nothing here names the shoot, because the email may be seen by the person the photos are for.
    guide: { href: '/guides/portrait-and-branding-shoot-prep/', label: 'Get ready for your shoot' },
  },
  'Portrait or branding': {
    key: 'portrait',
    todo: ['List every place the photos will be used.', 'Pull three outfits and try them on sitting down.', 'Save a few portraits you like, and one you don’t.'],
    guide: { href: '/guides/portrait-and-branding-shoot-prep/', label: 'Get ready for your shoot' },
  },
  'Corporate headshots': {
    key: 'portrait',
    todo: ['Count the people, and pick two dates that work for everyone.', 'Find a room with some space, or ask me about a studio.', 'List every place the photos will be used.'],
    guide: { href: '/corporate-headshots/#ready', label: 'Get your team ready' },
  },
  'Fashion or editorial': {
    key: 'fashion',
    todo: ['Count the looks.', 'Put your references in one folder.', 'Write down who is booking models, hair and makeup.'],
    guide: { href: '/guides/how-to-brief-a-fashion-shoot/', label: 'Write the brief' },
  },
  Aerial: {
    key: 'aerial',
    light: 'Low sun shows the shape of water, sand and buildings.',
    todo: ['Drop a pin on the exact place.', 'Decide whether you need stills, video or both.', 'Pick a second date in case of wind or fog.'],
    guide: { href: '/guides/how-to-plan-an-aerial-shoot/', label: 'Plan the flight' },
  },
  'Event or party': {
    key: 'other',
    todo: ['Write down the hours you want covered.', 'List the people and moments you cannot miss.', 'Ask the venue about parking and when I can get in.'],
    guide: { href: '/commercial-events/#event', label: 'About event photos' },
  },
  Product: {
    key: 'other',
    todo: ['Count the products and the angles you need of each.', 'List every place the photos will run, with sizes if you have them.', 'Save a few product photos you like.'],
    guide: { href: '/commercial-events/#product', label: 'About product photos' },
  },
  'Real estate': {
    key: 'other',
    light: 'Tell me which way the front faces, so we can pick the hour.',
    todo: ['Clear the counters and put the cars away.', 'Open the blinds and check that every light works.', 'List the rooms and views that sell the place.'],
    guide: { href: '/commercial-events/#real-estate', label: 'About real estate photos' },
    also: { href: '/guides/how-to-plan-an-aerial-shoot/', label: 'Plan the flight' },
  },
  School: {
    key: 'other',
    todo: ['Count the students, by class if you can.', 'For portraits, pick a room or a shady spot.', 'Check your school’s photo permission forms.'],
    guide: { href: '/commercial-events/#school', label: 'About school photos' },
  },
  Video: {
    key: 'other',
    todo: ['Write down in one sentence what the video is for.', 'Decide roughly how long it should run.', 'Save one or two videos you like.'],
    guide: { href: '/commercial-events/#video', label: 'About video' },
  },
  'Something else': {
    key: 'other',
    todo: ['Save a few photos that feel like what you want.', 'Think about where it should happen.', 'Note any dates that are fixed.'],
    guide: { href: '/guides/', label: 'Browse the guides' },
  },
};
