import lectureAudience from '../assets/events/problem-discovery-and-market-need/lecture-audience.webp';
import lectureRecap from '../assets/events/problem-discovery-and-market-need/lecture-recap.webp';
import lectureScreening from '../assets/events/problem-discovery-and-market-need/lecture-screening.webp';
import lecturePoster from '../assets/events/problem-discovery-and-market-need/problem-discovery-lecture-poster.webp';
import speakerPortrait from '../assets/events/problem-discovery-and-market-need/dr-sreekanth-madhavan.webp';
import bsnlPresentation from '../assets/events/bsnl-turnaround-challenge/bsnl-challenges-presentation.jpg';
import bsnlAudience from '../assets/events/bsnl-turnaround-challenge/participants-watching-presentation.jpg';
import bsnlParticipants from '../assets/events/bsnl-turnaround-challenge/challenge-participants.jpg';
import brainstormingGroup from '../assets/events/campus-brainstorming-session/students-brainstorming-together.webp';
import brainstormingDiscussion from '../assets/events/campus-brainstorming-session/students-discussing-campus-ideas.webp';
import brainstormingMap from '../assets/events/campus-brainstorming-session/brainstorming-idea-map.webp';
import brainstormingConversation from '../assets/events/campus-brainstorming-session/small-group-conversation.webp';
import brainstormingIdea from '../assets/events/campus-brainstorming-session/student-presenting-an-idea.webp';
import brainstormingRoom from '../assets/events/campus-brainstorming-session/student-addressing-the-room.webp';
import brainstormingPresenters from '../assets/events/campus-brainstorming-session/presenters-at-the-chalkboard.webp';

const recaps = [
  {
    slug: 'problem-discovery-and-market-need',
    title: 'Problem Discovery and Market Need',
    format: 'Entrepreneurship Lecture Series',
    startsAt: '2026-10-07T18:00:00+05:30',
    endsAt: '2026-10-07T19:00:00+05:30',
    venue: 'Room A01-007, IIT Palakkad (campus screening)',
    eligibility: 'Open to all students',
    description: 'Dr. Sreekanth Madhavan opened the Entrepreneurship Lecture Series by showing students how to test whether a problem is worth solving before they start building.',
    gallery: [
      { src: lectureAudience, alt: 'Students and faculty seated in the lecture hall during the screening', caption: 'Students and faculty at the campus screening.' },
      { src: lectureScreening, alt: 'The projected lecture viewed from the back of Room A01-007', caption: 'The first lecture was screened in Room A01-007 at IIT Palakkad.' },
      { src: lectureRecap, alt: 'Lecture recap graphic with photos of the audience and examples from the presentation', caption: 'Highlights from the lecture on identifying problems worth solving.' },
    ],
    lecture: {
      seriesLabel: 'Entrepreneurship Lecture Series · Part 1',
      subtitle: 'Finding Problems Worth Solving Before Building',
      poster: lecturePoster,
      speaker: {
        name: 'Dr. Sreekanth Madhavan',
        role: 'Founder & CEO, Kabani Tech Pvt. Ltd.',
        portrait: speakerPortrait,
        bio: 'Dr. Madhavan is an engineer and entrepreneur with experience in robotics, IoT and medical devices. He leads Kabani Tech, a Kerala-based hardware accelerator that helps teams design, prototype, test and manufacture products. IIT Palakkad’s IPTIF selected Kabani Tech for its IMPACT 2.0 programme.',
        education: 'He holds a PhD in Electrical Engineering from NIT Calicut, an MTech in Signal Processing from the College of Engineering, Trivandrum, and a BTech in Electronics and Communication from the University of Calicut.',
      },
      topics: [
        'Test whether a problem matters to potential users before spending time on code or hardware.',
        'Apply problem discovery to core engineering, software and AI projects.',
        'Use AI tools to speed up early research.',
      ],
      series: [
        'Problem discovery and market need',
        'Product-market fit and value proposition',
        'The first 100 days of a startup, including incorporation, team building and initial capital',
      ],
    },
  },
  {
    slug: 'bsnl-turnaround-challenge',
    title: 'BSNL Turnaround Challenge',
    format: 'Business strategy challenge',
    description: 'What would you do if you were asked to turn BSNL around? E-Cell invited students to put themselves in charge of the telecom provider and propose a strategy.',
    recap: 'Students suggested youth-focused campaigns, more affordable data plans, and a stronger digital presence. The exercise gave them a chance to think through how customer needs, pricing, and marketing can shape the choices of an established business.',
    gallery: [
      { src: bsnlPresentation, alt: 'A presenter stands beside a slide on BSNL’s key challenges', caption: 'A presentation on the challenges facing BSNL.' },
      { src: bsnlAudience, alt: 'Students watch a projected presentation from their seats', caption: 'Students follow the presentation during the strategy challenge.' },
      { src: bsnlParticipants, alt: 'Participants seated together in the classroom', caption: 'Participants at the BSNL Turnaround Challenge.' },
    ],
  },
  {
    slug: 'campus-brainstorming-session',
    title: 'Campus Brainstorming Session',
    format: 'Student ideation session',
    description: 'E-Cell brought IIT Palakkad students together to identify everyday challenges on campus and brainstorm practical ways to improve student life.',
    recap: 'Participants worked in groups and shared ideas with the room. The session gave students a chance to compare perspectives on familiar problems, build on each other’s ideas, and explore what a workable solution might look like.',
    gallery: [
      { src: brainstormingGroup, alt: 'Students gather around a classroom table to discuss their ideas', caption: 'A group works through ideas together.' },
      { src: brainstormingDiscussion, alt: 'Students listen as a participant speaks from between the classroom benches', caption: 'Students exchange perspectives during the session.' },
      { src: brainstormingMap, alt: 'A hand points to a handwritten diagram on a wooden desk', caption: 'Participants sketch out their ideas on a desk.' },
      { src: brainstormingConversation, alt: 'A small group talks beside a row of classroom benches', caption: 'A small-group discussion in the classroom.' },
      { src: brainstormingIdea, alt: 'A student presents in front of the E-Cell chalkboard', caption: 'A student shares an idea with the room.' },
      { src: brainstormingRoom, alt: 'A speaker addresses students seated in a classroom', caption: 'Participants listen to a presentation.' },
      { src: brainstormingPresenters, alt: 'Two speakers standing in front of the chalkboard', caption: 'Two speakers address the group.' },
    ],
  },
];

export const pastEvents = recaps.map((recap) => ({
  ...recap,
  status: 'past',
  photo: recap.gallery[0],
}));
