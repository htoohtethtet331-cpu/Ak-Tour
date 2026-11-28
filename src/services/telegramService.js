import { AK_TOUR_CONFIG, INITIAL_TELEGRAM_POSTS } from '../data/akTourData';

function cleanTelegramTextClient(raw = '') {
  return raw
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .trim();
}

function detectCategoryClient(text = '') {
  const lower = text.toLowerCase();
  if (
    lower.includes('freelance') ||
    lower.includes('residence') ||
    lower.includes('resident') ||
    lower.includes('company') ||
    lower.includes('license') ||
    lower.includes('bank account')
  ) {
    return { id: 'freelance', label: '🪪 Dubai Residence & Business' };
  }
  if (
    lower.includes('passport') ||
    lower.includes('ပတ်စ်ပို့') ||
    lower.includes('သက်တမ်းတိုး')
  ) {
    return { id: 'passport', label: '🛂 Passport ဝန်ဆောင်မှု' };
  }
  if (
    lower.includes('tour') ||
    lower.includes('package') ||
    lower.includes('pyramid') ||
    lower.includes('ပိရမစ်')
  ) {
    return { id: 'tour', label: '🏜️ Tour & Travel' };
  }
  if (
    lower.includes('ticket') ||
    lower.includes('လေယာဉ်') ||
    lower.includes('vvip') ||
    lower.includes('airport') ||
    lower.includes('လေဆိပ်')
  ) {
    return { id: 'airticket', label: '✈️ Air Ticket & Airport VVIP' };
  }
  if (lower.includes('mwd') || lower.includes('မြဝတီ') || lower.includes('border')) {
    return { id: 'border', label: '🌉 MWD Border Service' };
  }
  return { id: 'visa', label: '🇦🇪 Visa သတင်းနှင့် လမ်းညွှန်' };
}

function extractHighlightsClient(text = '') {
  const tags = [];
  if (/dubai|uae/i.test(text) || text.includes('ဒူဘိုင်း')) tags.push('🇦🇪 Dubai');
  if (/oman/i.test(text) || text.includes('အိုမန်')) tags.push('🇴🇲 Oman');
  if (/thailand/i.test(text) || text.includes('ထိုင်း')) tags.push('🇹🇭 Thailand');
  if (/malaysia/i.test(text) || text.includes('မလေးရှား')) tags.push('🇲🇾 Malaysia');
  if (/egypt|pyramid/i.test(text) || text.includes('အီဂျစ်')) tags.push('🇪🇬 Egypt');
  if (/ticket|လေယာဉ်/i.test(text)) tags.push('✈️ Air Ticket');
  if (/freelance|residence|resident/i.test(text)) tags.push('🪪 Residence');
  if (/company|bank/i.test(text)) tags.push('🏦 Business & Bank');
  if (/passport|ပတ်စ်ပို့/i.test(text)) tags.push('🛂 Passport');
  return tags.slice(0, 4);
}

function extractTitleClient(text = '') {
  const cleaned = cleanTelegramTextClient(text);
  const firstLine = cleaned.split('\n').map((l) => l.trim()).filter(Boolean)[0] || 'AK Tour သတင်း';
  const chars = Array.from(firstLine);
  return chars.length > 72 ? chars.slice(0, 70).join('') + '…' : firstLine;
}

function parseTelegramHtmlClient(html = '', channelId, username) {
  const blocks = html.split('tgme_widget_message_wrap').slice(1);
  const parsed = [];

  for (const block of blocks) {
    const postMatch = block.match(/data-post="([^"]+)\/(\d+)"/);
    const msgId = postMatch ? Number(postMatch[2]) : null;
    const textMatch = block.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    if (!textMatch) continue;

    const rawText = textMatch[1]
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n')
      .replace(/<[^>]+>/g, '');

    const cleanText = cleanTelegramTextClient(rawText);
    if (!cleanText) continue;

    const timeMatch = block.match(/datetime="([^"]+)"/);
    const bgMatches = [...block.matchAll(/background-image:url\('([^']+)'\)/g)];
    let imageUrl = null;
    for (const m of bgMatches) {
      const candidate = m[1];
      if (
        candidate &&
        !candidate.includes('telegram.org/img/emoji') &&
        !candidate.includes('avatar')
      ) {
        imageUrl = candidate.startsWith('//') ? `https:${candidate}` : candidate;
        break;
      }
    }

    const cat = detectCategoryClient(cleanText);
    parsed.push({
      id: `tg-${msgId || parsed.length}`,
      messageId: msgId || parsed.length + 1,
      channelId: String(channelId),
      channelTitle: 'AK Tour (Alkharif Tourism)',
      channelUsername: username,
      title: extractTitleClient(cleanText),
      text: cleanText,
      category: cat.id,
      categoryLabel: cat.label,
      highlights: extractHighlightsClient(cleanText),
      date: timeMatch ? timeMatch[1] : new Date().toISOString(),
      imageUrl,
      hasMedia: Boolean(imageUrl),
      postUrl: msgId ? `https://t.me/${username}/${msgId}` : `https://t.me/${username}`
    });
  }

  return parsed.reverse();
}

export async function fetchTelegramChannelPosts() {
  const channelId = AK_TOUR_CONFIG.telegramChannelId;
  const username = AK_TOUR_CONFIG.telegramChannelUsername;
  const livePosts = [];

  // 1. Primary Live Endpoint: Serverless Function / Vite Middleware (/api/telegram-channel)
  try {
    const res = await fetch(
      `/api/telegram-channel?channelId=${encodeURIComponent(channelId)}&username=${encodeURIComponent(username)}&t=${Date.now()}`,
      { cache: 'no-store' }
    );

    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.posts) && data.posts.length > 0) {
        livePosts.push(...data.posts);
      }
    }
  } catch (_) {
    // Fallback below if static host without /api/telegram-channel
  }

  // 2. Fallback Live Direct Fetch via CORS proxy if backend API returned 0 posts
  if (livePosts.length === 0 && username) {
    try {
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(
        `https://t.me/s/${username}?t=${Date.now()}`
      )}`;
      const res = await fetch(proxyUrl, { cache: 'no-store' });
      if (res.ok) {
        const html = await res.text();
        const parsed = parseTelegramHtmlClient(html, channelId, username);
        if (parsed.length > 0) {
          livePosts.push(...parsed);
        }
      }
    } catch (_) {
      // Ignore offline errors
    }
  }

  // Merge live posts with initial real channel posts by messageId so new posts appear at top
  const map = new Map();
  for (const post of [...livePosts, ...INITIAL_TELEGRAM_POSTS]) {
    const key = post.messageId || post.id;
    if (post && key && !map.has(key)) {
      map.set(key, post);
    }
  }

  const merged = Array.from(map.values()).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return {
    posts: merged,
    liveCount: livePosts.length
  };
}
