import userMail from '../../assets/icons/mail.svg';
import userLinkedIn from '../../assets/icons/team-linkedin.svg';
import PhotoFrame from '../shared/PhotoFrame.jsx';
import './UserCard.css';

function UserCard({ name, role, image, mail, linkedin, loading = 'lazy' }) {
    return (
        <article className="person-card">
            <PhotoFrame
                src={image}
                alt={`Portrait of ${name}`}
                placeholder={`Portrait of ${name}`}
                ratio="4 / 5"
                loading={loading}
            />
            <div className="person-card__identity">
                <h3>{name}</h3>
                <p>{role}</p>
            </div>
            {(mail || linkedin) && (
                <div className="person-card__links">
                    {mail && (
                        <a href={`mailto:${mail}`} className="text-link" aria-label={`Email ${name}`}>
                            <img src={userMail} alt="" width="16" height="16" />
                            <span>Email</span>
                        </a>
                    )}
                    {linkedin && (
                        <a
                            href={linkedin}
                            className="text-link"
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`LinkedIn for ${name} (opens in a new tab)`}
                        >
                            <img src={userLinkedIn} alt="" width="16" height="16" />
                            <span>LinkedIn</span>
                        </a>
                    )}
                </div>
            )}
        </article>
    );
}

export default UserCard;
