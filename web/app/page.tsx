import { profile } from "./content";
import { Icon } from "./icons";
import { ExternalLink, SiteShell } from "./site-shell";

export default function AboutPage() {
  return (
    <SiteShell current="/">
      <h1>{profile.name}</h1>
      <div className="about">
        <aside className="profile" aria-label="Contact">
          <img
            className="profile-photo"
            src={profile.photo.src}
            width={profile.photo.width}
            height={profile.photo.height}
            alt={profile.name}
          />
          <div>
            <ul className="profile-links">
              <li>
                <a href={`mailto:${profile.email}`} aria-label="Email">
                  <Icon name="email" />
                </a>
              </li>
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <Icon name={link.icon} />
                  </a>
                </li>
              ))}
            </ul>
            <p className="profile-email">{profile.email}</p>
          </div>
        </aside>
        <div className="prose">
          <p>
            I started programming at 14, botting{" "}
            <ExternalLink href="https://x.com/sunghoo_jung/status/2129961681044599167">
              sneakers
            </ExternalLink>{" "}
            and later{" "}
            <ExternalLink href="https://x.com/sunghoo_jung/status/2130844435525337449">
              NFTs
            </ExternalLink>
            . To beat a site, you had to know exactly how it worked, and that’s
            how I got into{" "}
            <a href="/projects#reverse-engineering-browser">
              reverse engineering
            </a>
            .
          </p>
          <p>
            Now I use that mindset on anything I’m interested in: take it apart,
            go all the way down the stack, and figure out how it works. I make{" "}
            <a href="/videos">videos</a> breaking down what I find.
          </p>
          <p>
            I’m an intern at{" "}
            <ExternalLink href="https://www.sixtyfour.ai/">
              Sixtyfour
            </ExternalLink>
            , previously at{" "}
            <ExternalLink href="https://www.gallatin.ai/">
              Gallatin AI
            </ExternalLink>
            .
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
