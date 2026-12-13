import businessPlanImage from '../assets/events/business-plan-expo-640.webp';
import businessPlanLarge from '../assets/events/business-plan-expo-1280.webp';
import hackathonImage from '../assets/events/hackathon-640.webp';
import hackathonLarge from '../assets/events/hackathon-1280.webp';
import { pastEvents } from './eventArchive.js';

export const programmes = [
  ...pastEvents,
  {
    slug: 'technical-hackathon',
    title: 'Technical Hackathon',
    format: '48-hour challenge',
    description: 'Work in a team to build a prototype or minimum viable product that addresses a technical problem.',
    photo: {
      src: hackathonImage,
      srcSet: `${hackathonImage} 640w, ${hackathonLarge} 1280w`,
      alt: 'Students collaborating at their laptops during the hackathon',
      placeholder: 'Student team building a prototype during the hackathon',
    },
  },
  {
    slug: 'business-plan-competition',
    title: 'Business Plan Competition',
    description: 'Develop a detailed business plan and pitch it to a jury.',
    photo: {
      src: businessPlanImage,
      srcSet: `${businessPlanImage} 640w, ${businessPlanLarge} 1280w`,
      alt: 'Participants seated around a table during a group discussion',
      placeholder: 'A team presenting its business plan to the jury',
    },
  },
];

const programmeGraphics = {
  'technical-hackathon': { kicker: 'Build Sprint', tag: '48-hour prototype challenge' },
  'business-plan-competition': { kicker: 'Venture Pitch', tag: 'Jury-evaluated plan' },
};

export function getProgrammeGraphic(programme, index, fallbackContext) {
  const base = programmeGraphics[programme?.slug] ?? {
    kicker: fallbackContext || 'Programme',
    tag: 'E-Cell IIT Palakkad',
  };
  const prefix = typeof index === 'number' && index >= 0
    ? `${String(index + 1).padStart(2, '0')} / `
    : '';
  return {
    kicker: `${prefix}${base.kicker}`,
    tag: base.tag,
  };
}

export const editionLabels = {
  upcoming: 'Upcoming',
  ongoing: 'In progress',
  past: 'Past event',
};

const dateTimeFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
});

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
});

const timeFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  timeStyle: 'short',
});

export function formatEventDay(date) {
  return dateFormatter.format(new Date(date));
}

export function formatEventTime(date) {
  return timeFormatter.format(new Date(date));
}

export function formatEventDate(date) {
  return `${dateTimeFormatter.format(new Date(date))} IST`;
}

function timestamp(value) {
  if (typeof value !== 'string' || !/(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return NaN;
  return Date.parse(value);
}

function getRegistrationUrl(value) {
  if (typeof value !== 'string') return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

// Add confirmed editions to their programme using timestamps with an explicit timezone offset.
export function getProgrammeEditions(programme, now = Date.now()) {
  return (programme.editions ?? []).flatMap((edition) => {
    const startTime = timestamp(edition.startsAt);
    const endTime = edition.endsAt == null ? startTime : timestamp(edition.endsAt);
    const registrationDeadline = timestamp(edition.registrationDeadline);
    if (typeof edition.slug !== 'string' || !edition.slug.trim()
      || !Number.isFinite(startTime) || !Number.isFinite(endTime) || endTime < startTime) return [];

    let status = 'ongoing';
    if (now < startTime) status = 'upcoming';
    if (now >= endTime) status = 'past';
    const registrationUrl = getRegistrationUrl(edition.registrationUrl);

    return [{
      ...edition,
      startTime,
      status,
      registrationUrl,
      registrationDeadline: Number.isFinite(registrationDeadline) ? edition.registrationDeadline : undefined,
      registrationOpen: Boolean(registrationUrl)
        && status !== 'past'
        && (edition.registrationDeadline == null || now <= registrationDeadline),
    }];
  });
}

export function getEventEditions(now = Date.now()) {
  const entries = programmes.flatMap((programme) => getProgrammeEditions(programme, now).map(
    (edition) => ({ programme, edition }),
  ));
  const past = [
    ...entries.filter(({ edition }) => edition.status === 'past'),
    ...pastEvents.map((programme) => ({ programme })),
  ];
  const chronologicalStart = ({ programme, edition }) =>
    edition?.startTime ?? (Date.parse(programme.startsAt) || 0);

  return {
    upcoming: entries.filter(({ edition }) => edition.status !== 'past')
      .sort((first, second) => first.edition.startTime - second.edition.startTime),
    past: past.sort((first, second) => chronologicalStart(second) - chronologicalStart(first)),
  };
}

export function eventPath(programme, edition) {
  const path = `/events/${programme.slug}`;
  return edition ? `${path}?${new URLSearchParams({ edition: edition.slug })}` : path;
}
