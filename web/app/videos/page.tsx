import type { Metadata } from "next";
import { profile, videos } from "../content";
import { ExternalLink, SiteShell } from "../site-shell";

export const metadata: Metadata = {
  title: `Videos | ${profile.name}`,
  description: `Short videos by ${profile.name}, posted on X.`,
  alternates: { canonical: "/videos" },
};

function formatDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

const xProfile = profile.links.find((link) => link.icon === "x")!.href;

export default function VideosPage() {
  return (
    <SiteShell current="/videos">
      <h1>Videos</h1>
      <p className="meta video-intro">
        Short explainers I make and post on{" "}
        <ExternalLink href={xProfile}>X</ExternalLink>.
      </p>
      <ul className="video-grid">
        {videos.map((video) => (
          <li id={video.id} key={video.id}>
            <ExternalLink href={video.href}>
              <span className="video-thumb">
                <img
                  src={video.thumbnail}
                  width={450}
                  height={800}
                  loading="lazy"
                  alt=""
                />
                <span className="video-duration">{video.duration}</span>
              </span>
              <span className="video-title">{video.title}</span>
            </ExternalLink>
            <time className="video-date" dateTime={video.date}>
              {formatDate(video.date)}
            </time>
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}
