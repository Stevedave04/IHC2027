'use client';

import { useEffect, useRef, useState } from 'react';
import { webpSources, SPEAKER_WIDTHS } from '../../lib/images';
import { minutes } from '../../lib/interviews';

/** Speaker interview. Nothing is requested from YouTube until the visitor presses play. */
export default function InterviewVideo({ video, name, photo }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef(null);

  useEffect(() => {
    if (isPlaying) playerRef.current?.focus();
  }, [isPlaying]);

  return (
    <section className="prof-video" aria-labelledby="prof-video-hl">
      <h2 className="prof-label" id="prof-video-hl">Interview</h2>
      <div className="prof-video-frame">
        {isPlaying ? (
          <iframe
            ref={playerRef}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={`Interview with ${name}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" className="prof-video-play" onClick={() => setIsPlaying(true)}>
            {photo && <img width="480" height="600" {...webpSources(photo, SPEAKER_WIDTHS)} sizes="300px" alt="" loading="lazy" />}
            <span className="prof-video-text">
              <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="26" fill="currentColor" /><path d="M21 16.5v19l15-9.5z" fill="var(--emerald)" /></svg>
              <span className="prof-video-title">Meet {name}</span>
              <span className="prof-video-length">Play interview · {minutes(video.seconds)} min</span>
            </span>
          </button>
        )}
      </div>
      <p className="prof-video-note">
        Pressing play loads the video from YouTube, which may store data on your device.{' '}
        <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
      </p>
    </section>
  );
}
