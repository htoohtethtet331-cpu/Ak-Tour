import fs from 'fs';
import path from 'path';

const DEFAULT_CHANNEL_ID = '-1003806310665';
const DEFAULT_CHANNEL_USERNAME = 'aktourdubai';
const CACHE_FILE = '/tmp/ak_tour_channel_posts.json';

async function fetchWithTimeout(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function loadEnvFallback() {
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf8');
      content.split('\n').forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx > 0) {
          const key = trimmed.slice(0, eqIdx).trim();
          const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
          if (!process.env[key] && val) {
            process.env[key] = val;
          }
        }
      });
    }
  } catch (_) {
    // ignore
  }
}

export function cleanTelegramText(raw = '') {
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

export function isServiceLogText(text = '') {
  const t = text.trim().toLowerCase();
  return (
    !t ||
    t === 'channel created' ||
    t === 'channel photo updated' ||
    t.startsWith('channel name was changed') ||
    t.startsWith('channel photo ')
  );
}

export function detectCategory(text = '') {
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
  if (lower.includes('passport') || lower.includes('ပတ်စ်ပို့') || lower.includes('သက်တမ်းတိုး')) {
    return { id: 'passport', label: '🛂 Passport ဝန်ဆောင်မှု' };
  }
  if (
    lower.includes('tour') ||
    lower.includes('package') ||
    lower.includes('pyramid') ||
    lower.includes('ပိရမစ်') ||
    lower.includes('လည်ပတ်')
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

export function extractTitle(text = '') {
  const cleaned = cleanTelegramText(text);
  const lines = cleaned
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (!lines.length) return 'AK Tour Official News';
  const firstLine = lines[0];
  const chars = Array.from(firstLine);
  if (chars.length > 72) {
    return chars.slice(0, 70).join('') + '…';
  }
  return firstLine;
}

export function extractHighlights(text = '') {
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
  if (/vvip|airport|လေဆိပ်/i.test(text)) tags.push('👑 Airport VVIP');
  return tags.slice(0, 4);
}

function readCachedPosts() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (_) {
    // ignore
  }
  return [];
}

function writeCachedPosts(posts) {
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(posts.slice(0, 50), null, 2), 'utf8');
  } catch (_) {
    // ignore
  }
}

function normalizeTelegramMessage(msg, channelId, channelUsername) {
  if (!msg) return null;
  const rawText = (msg.text || msg.caption || '').trim();
  const text = cleanTelegramText(rawText);
  if (isServiceLogText(text)) return null;

  const msgId = msg.message_id || Date.now();
  const dateSec = msg.date || Math.floor(Date.now() / 1000);
  const isoDate = new Date(dateSec * 1000).toISOString();
  const category = detectCategory(text);
  const cleanChannelNum = String(channelId).replace(/^-100/, '');
  const username = (msg.chat && msg.chat.username) || channelUsername;
  const title = extractTitle(text);

  // Extract photo or video file_id from Bot API message
  let imageUrl = null;
  let videoUrl = null;
  let mediaType = null;

  if (Array.isArray(msg.photo) && msg.photo.length > 0) {
    const largestPhoto = msg.photo[msg.photo.length - 1];
    if (largestPhoto && largestPhoto.file_id) {
      imageUrl = `/api/telegram-channel?fileId=${encodeURIComponent(largestPhoto.file_id)}`;
      mediaType = 'photo';
    }
  }

  const videoObj = msg.video || msg.animation || msg.video_note;
  if (videoObj) {
    mediaType = 'video';
    if (videoObj.file_id) {
      videoUrl = `/api/telegram-channel?fileId=${encodeURIComponent(videoObj.file_id)}`;
    }
    const thumbObj = videoObj.thumbnail || videoObj.thumb;
    if (thumbObj && thumbObj.file_id) {
      imageUrl = `/api/telegram-channel?fileId=${encodeURIComponent(thumbObj.file_id)}`;
    }
  }

  const postUrl = username
    ? `https://t.me/${username}/${msgId}`
    : `https://t.me/c/${cleanChannelNum}/${msgId}`;

  return {
    id: `tg-${msgId}`,
    messageId: msgId,
    channelId: String((msg.chat && msg.chat.id) || channelId),
    channelTitle: (msg.chat && msg.chat.title) || 'AK Tour (Alkharif Tourism)',
    channelUsername: username,
    title,
    text,
    category: category.id,
    categoryLabel: category.label,
    highlights: extractHighlights(text),
    date: isoDate,
    views: msg.views || null,
    imageUrl,
    videoUrl,
    hasMedia: Boolean(imageUrl || videoUrl),
    mediaType,
    postUrl,
    source: 'telegram_bot_api'
  };
}

async function fetchPublicChannelPreview(channelUsername, channelId) {
  if (!channelUsername) return [];
  try {
    const res = await fetchWithTimeout(
      `https://t.me/s/${channelUsername}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
        }
      },
      3500
    );
    if (!res.ok) return [];
    const html = await res.text();

    const blocks = html.split('tgme_widget_message_wrap').slice(1);
    const rawItems = [];

    for (const block of blocks) {
      if (block.includes('tgme_widget_message_service')) continue;
      const postMatch = block.match(/data-post="([^"]+)\/(\d+)"/);
      const msgId = postMatch ? Number(postMatch[2]) : null;
      const textMatch = block.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/);

      let cleanText = '';
      if (textMatch) {
        const rawText = textMatch[1]
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<\/p>/gi, '\n')
          .replace(/<[^>]+>/g, '');
        cleanText = cleanTelegramText(rawText);
      }

      const timeMatch = block.match(/datetime="([^"]+)"/);
      const viewsMatch = block.match(/<span class="tgme_widget_message_views">([^<]+)<\/span>/);

      // Extract Photo or Video Thumbnail URL
      const bgMatches = [...block.matchAll(/background-image:\s*url\(['"]?([^'")]+)['"]?\)/g)];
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

      // Extract Direct Video MP4 URL if present in <video src="...">
      const videoMatch = block.match(/<video[^>]+src=['"]([^'"]+)['"]/i);
      let videoUrl = videoMatch ? videoMatch[1] : null;
      if (videoUrl && videoUrl.startsWith('//')) {
        videoUrl = `https:${videoUrl}`;
      }

      const isVideoPost =
        Boolean(videoUrl) ||
        block.includes('tgme_widget_message_video') ||
        block.includes('tgme_widget_message_roundvideo');

      rawItems.push({
        msgId,
        cleanText,
        imageUrl,
        videoUrl,
        isVideoPost,
        date: timeMatch ? timeMatch[1] : new Date().toISOString(),
        views: viewsMatch ? viewsMatch[1].trim() : null
      });
    }

    // Pair adjacent media-only messages (e.g. Photo/Video in #19 + Text in #20)
    for (let i = 0; i < rawItems.length; i++) {
      const curr = rawItems[i];
      if (curr.cleanText && !curr.imageUrl && !curr.videoUrl) {
        if (i > 0 && !rawItems[i - 1].cleanText && (rawItems[i - 1].imageUrl || rawItems[i - 1].videoUrl)) {
          curr.imageUrl = rawItems[i - 1].imageUrl;
          curr.videoUrl = rawItems[i - 1].videoUrl;
          curr.isVideoPost = rawItems[i - 1].isVideoPost;
        } else if (
          i + 1 < rawItems.length &&
          !rawItems[i + 1].cleanText &&
          (rawItems[i + 1].imageUrl || rawItems[i + 1].videoUrl)
        ) {
          curr.imageUrl = rawItems[i + 1].imageUrl;
          curr.videoUrl = rawItems[i + 1].videoUrl;
          curr.isVideoPost = rawItems[i + 1].isVideoPost;
        }
      }
    }

    const parsedPosts = [];
    for (const item of rawItems) {
      if (isServiceLogText(item.cleanText)) continue;
      const category = detectCategory(item.cleanText);
      const title = extractTitle(item.cleanText);

      parsedPosts.push({
        id: `tg-${item.msgId || parsedPosts.length}`,
        messageId: item.msgId || parsedPosts.length + 1,
        channelId: String(channelId),
        channelTitle: 'AK Tour (Alkharif Tourism)',
        channelUsername,
        title,
        text: item.cleanText,
        category: category.id,
        categoryLabel: category.label,
        highlights: extractHighlights(item.cleanText),
        date: item.date,
        views: item.views,
        imageUrl: item.imageUrl || null,
        videoUrl: item.videoUrl || null,
        hasMedia: Boolean(item.imageUrl || item.videoUrl),
        mediaType: item.isVideoPost ? 'video' : item.imageUrl ? 'photo' : null,
        postUrl: item.msgId
          ? `https://t.me/${channelUsername}/${item.msgId}`
          : `https://t.me/${channelUsername}`,
        source: 'telegram_public_web'
      });
    }

    return parsedPosts.reverse();
  } catch (_) {
    return [];
  }
}

async function fetchBotChannelUpdates(botToken, channelId, channelUsername) {
  if (!botToken) return { posts: [], chatInfo: null };
  const posts = [];
  let chatInfo = null;

  try {
    const updatesRes = await fetchWithTimeout(
      `https://api.telegram.org/bot${botToken}/getUpdates?limit=40&allowed_updates=${encodeURIComponent(
        JSON.stringify(['channel_post', 'edited_channel_post', 'message'])
      )}`,
      {},
      2800
    );
    const updatesData = await updatesRes.json();
    if (updatesData && updatesData.ok && Array.isArray(updatesData.result)) {
      for (const upd of updatesData.result) {
        const msg = upd.channel_post || upd.edited_channel_post || upd.message;
        if (!msg || !msg.chat) continue;
        const msgChatId = String(msg.chat.id);
        const msgUsername = (msg.chat.username || '').toLowerCase();
        if (
          msgChatId === String(channelId) ||
          (channelUsername && msgUsername === channelUsername.toLowerCase())
        ) {
          const normalized = normalizeTelegramMessage(
            msg,
            channelId,
            channelUsername
          );
          if (normalized) posts.push(normalized);
        }
      }
    }
  } catch (_) {
    // ignore timeout
  }

  return { posts: posts.reverse(), chatInfo };
}

export async function handler(event) {
  loadEnvFallback();

  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, X-Telegram-Bot-Token',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Content-Type': 'application/json; charset=utf-8'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  const botToken =
    (event.headers && (event.headers['x-telegram-bot-token'] || event.headers['X-Telegram-Bot-Token'])) ||
    process.env.TELEGRAM_BOT_TOKEN ||
    '';

  // Proxy Telegram Bot API file_id (for photos, videos, and video thumbnails)
  const fileId = event.queryStringParameters && event.queryStringParameters.fileId;
  if (fileId && botToken) {
    try {
      const fRes = await fetchWithTimeout(
        `https://api.telegram.org/bot${botToken}/getFile?file_id=${encodeURIComponent(fileId)}`,
        {},
        3000
      );
      const fData = await fRes.json();
      if (fData && fData.ok && fData.result && fData.result.file_path) {
        const downloadUrl = `https://api.telegram.org/file/bot${botToken}/${fData.result.file_path}`;
        return {
          statusCode: 302,
          headers: {
            Location: downloadUrl,
            'Cache-Control': 'public, max-age=3600'
          },
          body: ''
        };
      }
    } catch (_) {
      // fall through
    }
    return { statusCode: 404, headers, body: JSON.stringify({ ok: false }) };
  }

  const channelId =
    (event.queryStringParameters && event.queryStringParameters.channelId) ||
    process.env.TELEGRAM_CHANNEL_ID ||
    DEFAULT_CHANNEL_ID;
  const channelUsername =
    (event.queryStringParameters && event.queryStringParameters.username) ||
    process.env.TELEGRAM_CHANNEL_USERNAME ||
    DEFAULT_CHANNEL_USERNAME;

  if (event.httpMethod === 'POST') {
    try {
      const payload = JSON.parse(event.body || '{}');
      const msg = payload.channel_post || payload.edited_channel_post || payload.message;
      if (msg && msg.chat) {
        const msgChatId = String(msg.chat.id);
        if (msgChatId === String(channelId) || !channelId) {
          const post = normalizeTelegramMessage(msg, channelId, channelUsername);
          if (post) {
            const existing = readCachedPosts().filter((p) => p.messageId !== post.messageId);
            writeCachedPosts([post, ...existing]);
          }
        }
      }
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ ok: true, channelId })
      };
    } catch (err) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ ok: false, error: err.message })
      };
    }
  }

  const cachedPosts = readCachedPosts()
    .filter((p) => p && !isServiceLogText(p.text))
    .map((p) => {
      const title = extractTitle(p.text);
      const clean = cleanTelegramText(p.text);
      const validImg =
        p.imageUrl &&
        !p.imageUrl.includes('telegram.org/img/emoji') &&
        !p.imageUrl.startsWith('/images/news/')
          ? p.imageUrl
          : null;
      return {
        ...p,
        id: `tg-${p.messageId}`,
        title,
        text: clean,
        category: detectCategory(clean).id,
        categoryLabel: detectCategory(clean).label,
        highlights: extractHighlights(clean),
        imageUrl: validImg,
        videoUrl: p.videoUrl || null
      };
    });

  const [{ posts: botPosts, chatInfo }, webPosts] = await Promise.all([
    fetchBotChannelUpdates(botToken, channelId, channelUsername),
    fetchPublicChannelPreview(channelUsername, channelId)
  ]);

  const mergedMap = new Map();
  for (const post of [...botPosts, ...webPosts, ...cachedPosts]) {
    if (post && post.messageId && !mergedMap.has(post.messageId)) {
      mergedMap.set(post.messageId, post);
    }
  }

  const mergedPosts = Array.from(mergedMap.values()).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (mergedPosts.length > 0) {
    writeCachedPosts(mergedPosts);
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      ok: true,
      channelId: String(channelId),
      channelUsername,
      botConfigured: Boolean(botToken),
      chatInfo: chatInfo || {
        id: String(channelId),
        title: 'AK Tour (Alkharif Tourism)',
        username: channelUsername
      },
      count: mergedPosts.length,
      posts: mergedPosts
    })
  };
}
