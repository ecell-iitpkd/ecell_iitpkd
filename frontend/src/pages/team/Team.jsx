import { Link } from 'react-router-dom';
import UserCard from '../../components/team/UserCard.jsx';
import { coreTeam, leadership } from '../../components/team/teamGroups.js';
import './Team.css';

function RosterGrid({ members }) {
    return (
        <ul className="team-page__grid" role="list">
            {members.map((member) => (
                <li key={member.name}><UserCard {...member} /></li>
            ))}
        </ul>
    );
}

function Team() {
    const totalMembers = leadership.length + coreTeam.length;

    return (
        <div className="container team-page">
            <header className="team-page__intro">
                <div>
                    <h1>Meet the team</h1>
                    <p>The students and faculty behind IIT Palakkad’s Entrepreneurship Cell.</p>
                </div>

                <aside className="team-page__summary" aria-label="Team composition">
                    <p className="section-kicker">2026 Cohort · IIT Palakkad</p>
                    <dl className="team-page__metrics">
                        <div>
                            <dt>Total members</dt>
                            <dd>{totalMembers}</dd>
                        </div>
                        <div>
                            <dt>Leadership</dt>
                            <dd>{leadership.length}</dd>
                        </div>
                        <div>
                            <dt>Core team</dt>
                            <dd>{coreTeam.length}</dd>
                        </div>
                    </dl>
                    <div className="team-page__summary-footer">
                        <Link className="text-link" to="/contact">
                            Join or reach the team <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </aside>
            </header>

            <section className="team-page__section" aria-labelledby="team-leadership">
                <h2 id="team-leadership">Leadership</h2>
                <RosterGrid members={leadership} />
            </section>

            <section className="team-page__section" aria-labelledby="team-core">
                <h2 id="team-core">Core Team</h2>
                <RosterGrid members={coreTeam} />
            </section>
        </div>
    );
}

export default Team;
