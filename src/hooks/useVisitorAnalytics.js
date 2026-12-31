// hooks/useVisitorAnalytics.js
// Privacy-respecting production visitor & high-intent event analytics via Telegram.
// Features:
// - Bot / link-preview crawler filter
// - 3-provider IP geolocation fallback chain (ipapi.co -> ipwho.is -> freeipapi.com) + Maps link
// - Client Hints (navigator.userAgentData) + UA fallback, display, hardware, network, timezone
// - Smart referrer + UTM source/medium/campaign parsing
// - Anonymous localStorage repeat-visit counter
// - Reusable trackAnalyticsEvent() for Resume View / Download & GitHub / LinkedIn / Email clicks
// - Skipped in dev mode; silent failure with zero console noise
import { useEffect } from 'react';

const BOT_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|whatsapp|slackbot|linkedinbot|discordbot|telegrambot|twitterbot|preview|headlesschrome|lighthouse|pagespeed|gtmetrix|uptime/i;

const VISIT_STORAGE_KEY = 'vg_portfolio_visits';
const FIRST_SEEN_KEY = 'vg_portfolio_first_seen';

let hasFiredThisLoad = false;
let cachedVisitorContext = null;

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getEnv() {
  return {
    botToken: import.meta.env.VITE_ANALYTICS_BOT_TOKEN,
    chatId: import.meta.env.VITE_ANALYTICS_CHAT_ID,
  };
}

function canSend() {
  if (import.meta.env.DEV) return false;
  if (BOT_PATTERN.test(navigator.userAgent || '')) return false;
  const { botToken, chatId } = getEnv();
  return Boolean(botToken && chatId && !botToken.includes('your_analytics_bot_token_here'));
}

async function fetchJsonWithTimeout(url, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchGeoData() {
  // 1. Primary: ipapi.co
  const p1 = await fetchJsonWithTimeout('https://ipapi.co/json/');
  if (p1 && p1.ip && !p1.error) {
    return {
      ip: p1.ip,
      city: p1.city || 'Unknown',
      region: p1.region || '',
      country: p1.country_name || 'Unknown',
      postal: p1.postal || '',
      lat: typeof p1.latitude === 'number' ? p1.latitude : null,
      lon: typeof p1.longitude === 'number' ? p1.longitude : null,
      isp: p1.org || 'Unknown',
      asn: p1.asn || '',
      provider: 'ipapi.co',
    };
  }

  // 2. Fallback: ipwho.is
  const p2 = await fetchJsonWithTimeout('https://ipwho.is/');
  if (p2 && p2.success !== false && p2.ip) {
    return {
      ip: p2.ip,
      city: p2.city || 'Unknown',
      region: p2.region || '',
      country: p2.country || 'Unknown',
      postal: p2.postal || '',
      lat: typeof p2.latitude === 'number' ? p2.latitude : null,
      lon: typeof p2.longitude === 'number' ? p2.longitude : null,
      isp: p2.connection?.isp || p2.connection?.org || 'Unknown',
      asn: p2.connection?.asn ? `AS${p2.connection.asn}` : '',
      provider: 'ipwho.is',
    };
  }

  // 3. Fallback: freeipapi.com
  const p3 = await fetchJsonWithTimeout('https://freeipapi.com/api/json');
  if (p3 && p3.ipAddress) {
    return {
      ip: p3.ipAddress,
      city: p3.cityName || 'Unknown',
      region: p3.regionName || '',
      country: p3.countryName || 'Unknown',
      postal: p3.zipCode || '',
      lat: typeof p3.latitude === 'number' ? p3.latitude : null,
      lon: typeof p3.longitude === 'number' ? p3.longitude : null,
      isp: 'Unknown',
      asn: '',
      provider: 'freeipapi.com',
    };
  }

  return {
    ip: 'Unknown',
    city: 'Unknown',
    region: '',
    country: 'Unknown',
    postal: '',
    lat: null,
    lon: null,
    isp: 'Unknown',
    asn: '',
    provider: 'none',
  };
}

function parseUA(ua) {
  let browser = 'Unknown Browser';
  let match = null;

  if ((match = ua.match(/Edg(?:A|iOS)?\/([\d.]+)/))) browser = `Edge ${match[1].split('.')[0]}`;
  else if ((match = ua.match(/OPR\/([\d.]+)/))) browser = `Opera ${match[1].split('.')[0]}`;
  else if ((match = ua.match(/SamsungBrowser\/([\d.]+)/))) browser = `Samsung Internet ${match[1].split('.')[0]}`;
  else if ((match = ua.match(/Firefox\/([\d.]+)/))) browser = `Firefox ${match[1].split('.')[0]}`;
  else if ((match = ua.match(/CriOS\/([\d.]+)/))) browser = `Chrome ${match[1].split('.')[0]}`;
  else if ((match = ua.match(/Chrome\/([\d.]+)/))) browser = `Chrome ${match[1].split('.')[0]}`;
  else if ((match = ua.match(/Version\/([\d.]+).*Safari/))) browser = `Safari ${match[1].split('.')[0]}`;

  let os = 'Unknown OS';
  if (/Windows NT 10\.0/.test(ua)) os = 'Windows 10/11';
  else if (/Android ([\d.]+)/.test(ua)) os = `Android ${ua.match(/Android ([\d.]+)/)[1]}`;
  else if (/iPhone OS ([\d_]+)/.test(ua)) os = `iOS ${ua.match(/iPhone OS ([\d_]+)/)[1].replace(/_/g, '.')}`;
  else if (/iPad; CPU OS ([\d_]+)/.test(ua)) os = `iPadOS ${ua.match(/iPad; CPU OS ([\d_]+)/)[1].replace(/_/g, '.')}`;
  else if (/Mac OS X ([\d_]+)/.test(ua)) os = `macOS ${ua.match(/Mac OS X ([\d_]+)/)[1].replace(/_/g, '.')}`;
  else if (/Linux/.test(ua)) os = 'Linux';

  const isTablet = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
  const isMobile = !isTablet && /Mobi|Android|iPhone|iPod/i.test(ua);
  const deviceType = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop';

  return { browser, os, deviceType };
}

async function getDeviceInfo() {
  const ua = navigator.userAgent || '';
  const fallback = parseUA(ua);
  let { browser, os, deviceType } = fallback;
  let model = '';

  try {
    const uad = navigator.userAgentData;
    if (uad && typeof uad.getHighEntropyValues === 'function') {
      const hints = await uad.getHighEntropyValues([
        'platform',
        'platformVersion',
        'model',
        'fullVersionList',
      ]);

      if (hints.platform) {
        const major = parseInt((hints.platformVersion || '').split('.')[0], 10);
        if (hints.platform === 'Windows' && !Number.isNaN(major)) {
          os = major >= 13 ? 'Windows 11' : 'Windows 10';
        } else if (hints.platformVersion) {
          os = `${hints.platform} ${hints.platformVersion.split('.')[0]}`;
        } else {
          os = hints.platform;
        }
      }

      if (hints.model) model = hints.model;

      const brands = Array.isArray(hints.fullVersionList) ? hints.fullVersionList : [];
      const realBrand = brands.find(
        (b) => !/Not.?A.?Brand|Chromium/i.test(b.brand)
      );
      if (realBrand) {
        browser = `${realBrand.brand} ${(realBrand.version || '').split('.')[0]}`.trim();
      }

      if (uad.mobile) deviceType = 'Mobile';
    }
  } catch {
    // Keep clean UA fallback
  }

  return { browser, os, deviceType, model };
}

function getTrafficSource() {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get('utm_source');
  const utmMedium = params.get('utm_medium');
  const utmCampaign = params.get('utm_campaign');

  const rawRef = document.referrer || '';
  let refLabel = 'Direct / None';

  if (rawRef) {
    try {
      const host = new URL(rawRef).hostname.replace(/^www\./i, '').toLowerCase();
      if (host.includes('linkedin')) refLabel = 'LinkedIn';
      else if (host.includes('github')) refLabel = 'GitHub';
      else if (host.includes('google')) refLabel = 'Google Search';
      else if (host.includes('bing')) refLabel = 'Bing Search';
      else if (host.includes('twitter') || host === 'x.com' || host === 't.co') refLabel = 'X / Twitter';
      else if (host.includes('whatsapp')) refLabel = 'WhatsApp';
      else refLabel = host;
    } catch {
      refLabel = rawRef;
    }
  }

  const utmParts = [utmSource, utmMedium, utmCampaign].filter(Boolean);
  const utmLabel = utmParts.length ? utmParts.join(' / ') : '';

  return { refLabel, utmLabel, landingUrl: window.location.href };
}

function getVisitStats() {
  try {
    const prev = parseInt(localStorage.getItem(VISIT_STORAGE_KEY) || '0', 10) || 0;
    const count = prev + 1;
    localStorage.setItem(VISIT_STORAGE_KEY, String(count));
    let firstSeen = localStorage.getItem(FIRST_SEEN_KEY);
    if (!firstSeen) {
      firstSeen = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' });
      localStorage.setItem(FIRST_SEEN_KEY, firstSeen);
    }
    return { count, firstSeen };
  } catch {
    return { count: 1, firstSeen: '' };
  }
}

async function sendTelegramMessage(htmlText) {
  if (!canSend()) return;
  const { botToken, chatId } = getEnv();
  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: htmlText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });
  } catch {
    // Silent failure so visitor experience is unaffected
  }
}

export function trackAnalyticsEvent(eventName, detail = '') {
  if (!canSend()) return;
  const ctx = cachedVisitorContext;
  const istTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const who = ctx ? `${esc(ctx.locationLine)} · ${esc(ctx.ip)}` : 'Active visitor';
  const device = ctx ? `${esc(ctx.deviceType)} · ${esc(ctx.os)} · ${esc(ctx.browser)}` : '';

  const message = [
    `<b>Portfolio Event: ${esc(eventName)}</b>`,
    detail ? `<b>Detail:</b> ${esc(detail)}` : '',
    `<b>Visitor:</b> ${who}`,
    device ? `<b>Device:</b> ${device}` : '',
    `<b>Time (IST):</b> ${esc(istTime)}`,
  ]
    .filter(Boolean)
    .join('\n');

  sendTelegramMessage(message);
}

export function useVisitorAnalytics() {
  useEffect(() => {
    if (hasFiredThisLoad || !canSend()) return;
    hasFiredThisLoad = true;

    const trackVisitor = async () => {
      const [geo, device] = await Promise.all([fetchGeoData(), getDeviceInfo()]);
      const { refLabel, utmLabel, landingUrl } = getTrafficSource();
      const visit = getVisitStats();

      const locationParts = [geo.city, geo.region, geo.country].filter(
        (p) => p && p !== 'Unknown'
      );
      const locationLine = locationParts.length ? locationParts.join(', ') : 'Unknown';
      const mapsLink =
        geo.lat !== null && geo.lon !== null
          ? `https://maps.google.com/?q=${geo.lat},${geo.lon}`
          : '';

      // Save context for high-intent event pings (no extra API calls)
      cachedVisitorContext = {
        ip: geo.ip,
        locationLine,
        deviceType: device.deviceType,
        os: device.os,
        browser: device.browser,
      };

      const screenRes = `${window.screen.width}x${window.screen.height}`;
      const viewport = `${window.innerWidth}x${window.innerHeight}`;
      const dpr = window.devicePixelRatio || 1;
      const touch = navigator.maxTouchPoints > 0 || 'ontouchstart' in window ? 'Yes' : 'No';
      const orientation = window.innerWidth >= window.innerHeight ? 'Landscape' : 'Portrait';
      const cores = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : '';
      const ram = navigator.deviceMemory ? `~${navigator.deviceMemory} GB RAM` : '';
      const hwLine = [cores, ram].filter(Boolean).join(' · ') || 'N/A';

      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const netLine = conn
        ? [conn.effectiveType?.toUpperCase(), conn.downlink ? `${conn.downlink} Mbps` : '']
            .filter(Boolean)
            .join(' · ') || 'N/A'
        : 'N/A';

      const visitorTZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
      const localTime = new Date().toLocaleString('en-US', { timeZone: visitorTZ });
      const istTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
      const langs = (navigator.languages && navigator.languages.length
        ? navigator.languages.slice(0, 3)
        : [navigator.language]
      )
        .filter(Boolean)
        .join(', ');
      const colorPref = window.matchMedia?.('(prefers-color-scheme: dark)').matches
        ? 'Dark'
        : 'Light';

      const visitBadge =
        visit.count > 1
          ? `Returning Visitor (Visit #${visit.count}${visit.firstSeen ? `, first: ${visit.firstSeen}` : ''})`
          : 'New Visitor (Visit #1)';

      const message = [
        `<b>New Portfolio Visitor</b>`,
        `<b>Status:</b> ${esc(visitBadge)}`,
        '',
        `<b>Location (IP Est.):</b> ${esc(locationLine)}${geo.postal ? ` (${esc(geo.postal)})` : ''}`,
        mapsLink ? `<b>Map:</b> <a href="${esc(mapsLink)}">Open Google Maps</a>` : '',
        `<b>IP:</b> ${esc(geo.ip)} <i>(${esc(geo.provider)})</i>`,
        `<b>ISP / ASN:</b> ${esc(geo.isp)}${geo.asn ? ` · ${esc(geo.asn)}` : ''}`,
        '',
        `<b>Device:</b> ${esc(device.deviceType)}${device.model ? ` (${esc(device.model)})` : ''} · ${esc(device.os)} · ${esc(device.browser)}`,
        `<b>Display:</b> Screen ${esc(screenRes)} · Viewport ${esc(viewport)} · ${dpr}x DPR · ${orientation} · Touch: ${touch}`,
        `<b>Hardware:</b> ${esc(hwLine)}`,
        `<b>Network:</b> ${esc(netLine)} · Theme Pref: ${colorPref}`,
        '',
        `<b>Source:</b> ${esc(refLabel)}${utmLabel ? ` · UTM: ${esc(utmLabel)}` : ''}`,
        `<b>Landing:</b> ${esc(landingUrl)}`,
        `<b>Languages:</b> ${esc(langs)}`,
        `<b>Visitor TZ:</b> ${esc(visitorTZ)} (${esc(localTime)})`,
        `<b>Time (IST):</b> ${esc(istTime)}`,
      ]
        .filter(Boolean)
        .join('\n');

      await sendTelegramMessage(message);
    };

    const timer = window.setTimeout(trackVisitor, 1500);
    return () => window.clearTimeout(timer);
  }, []);
}
