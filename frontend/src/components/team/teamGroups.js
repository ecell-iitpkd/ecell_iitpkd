import teamData from '../../data/teamData26.js';

const leadershipRoles = ['Faculty Advisor', 'Head', 'Deputy Head'];
const mentorRoles = ['Mentor', 'Logistics Head & Media Mentor', 'Tech Mentor'];
const mismatchedProfiles = new Set(['shreyas-vadthya-788928250', 'aashutosh-kr-ray-9b505b312']);

const roster = teamData.map((member) => {
    const profile = member.linkedin?.match(/\/in\/([^/?#]+)/)?.[1];
    return profile && !mismatchedProfiles.has(profile)
        ? member
        : { ...member, linkedin: '' };
});

export const leadership = leadershipRoles.flatMap((role) =>
    roster.filter((member) => member.role === role),
);

export const coreTeam = [
    ...mentorRoles.flatMap((role) => roster.filter((member) => member.role === role)),
    ...roster.filter((member) =>
        !leadershipRoles.includes(member.role) && !mentorRoles.includes(member.role),
    ),
];
