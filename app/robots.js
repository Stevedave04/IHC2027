import { SITE_URL } from '../lib/site';

export const dynamic = 'force-static';

// Everyone, including AI search and answer engines, is welcome.
const AGENTS = [
  '*', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot',
  'PerplexityBot', 'Google-Extended', 'Bingbot',
];

export default function robots() {
  return {
    rules: AGENTS.map(userAgent => ({ userAgent, allow: '/' })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
