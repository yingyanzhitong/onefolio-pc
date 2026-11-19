import {serverRequest} from './server';

export type FollowKind = 'following' | 'followers';
export interface FollowSummary {followingCount: number; followerCount: number}
export interface FollowProfile {id: string; name: string; avatarUrl: string; canVisit: boolean}
export interface Notice {
  id: number; title: string; content: string; createdAt: number; readAt: number;
  path?: string; destination?: string;
}
export interface NoticeSummary {unreadCount: number; throughId: number}
export interface CursorPage<T> {items: T[]; nextBefore: number}

export const followsPath = '/home/follows';
export const notificationsPath = '/home/notifications';
export const socialToken = () => localStorage.getItem('LOGIN_TOKEN') || '';
export const webSocialEnabled = () => window.__ONEFOLIO_SERVER__ && document.documentElement.dataset.runtime === 'browser';
export const portfolioPath = (home: string, work?: string) => `/portfolio/${encodeURIComponent(home)}${work ? '/work/' + encodeURIComponent(work) : ''}`;
const portfolioReturn = /^\/portfolio\/[a-zA-Z0-9_-]{1,80}(?:\/work\/[a-zA-Z0-9_-]{1,100})?$/;
const pendingKey = 'onefolio.portfolio.follow-after-login';
let approvedFollow = '';

export function portfolioLogin(path: string, follow = false) {
  sessionStorage.removeItem(pendingKey);
  if (!portfolioReturn.test(path)) return '/login';
  if (follow) sessionStorage.setItem(pendingKey, path);
  return '/login?returnTo=' + encodeURIComponent(path);
}
export function portfolioAfterLogin(path: unknown) {
  approvedFollow = '';
  const pending = sessionStorage.getItem(pendingKey);
  sessionStorage.removeItem(pendingKey);
  if (typeof path !== 'string' || !portfolioReturn.test(path)) return '/';
  if (pending === path) approvedFollow = path;
  return path;
}
export function consumePortfolioFollow(path: string) {
  const match = approvedFollow === path;
  approvedFollow = '';
  return match;
}

export function notificationDestination(notice: Notice) {
  const target = notice.path?.match(/^\/packages\/works\/detail\?id=([a-zA-Z0-9_-]{1,100})&home=([a-zA-Z0-9_-]{1,80})$/);
  if (target) return portfolioPath(target[2], target[1]);
  if (notice.destination === 'storage' || notice.path === '/packages/membership/storage') return '/home/strong';
  return '';
}

export const webSocialChange = 'onefolio:social-changed';
const onlineOptions = (signal?: AbortSignal) => ({signal, redirectOnUnauthorized: false});
export const followSummary = (signal?: AbortSignal) =>
  serverRequest<FollowSummary>('/v1/me/follows/summary', onlineOptions(signal));
export const followPage = (kind: FollowKind, before: number, signal?: AbortSignal) =>
  serverRequest<CursorPage<FollowProfile>>(`/v1/me/follows?kind=${kind}&before=${before}`, onlineOptions(signal));
const followResource = (home: string) => '/v1/me/follows/home/' + encodeURIComponent(home);
export const followState = (home: string, signal?: AbortSignal) =>
  serverRequest<{following: boolean; canFollow?: boolean}>(followResource(home), onlineOptions(signal));
export async function changeFollow(home: string, following: boolean) {
  const result = await serverRequest<{following: boolean}>(followResource(home), {
    ...onlineOptions(), method: 'PATCH', data: {following},
  });
  window.dispatchEvent(new Event(webSocialChange));
  return result;
}
export const noticeSummary = (signal?: AbortSignal) =>
  serverRequest<NoticeSummary>('/v1/me/notifications/summary', onlineOptions(signal));
export const noticePage = (before: number, signal?: AbortSignal) =>
  serverRequest<NoticeSummary & CursorPage<Notice>>(`/v1/me/notifications?before=${before}`, onlineOptions(signal));
export async function markNoticesRead(data: {id: number} | {throughId: number}) {
  const result = await serverRequest<NoticeSummary>('/v1/me/notifications/read', {...onlineOptions(), method: 'POST', data});
  window.dispatchEvent(new Event(webSocialChange));
  return result;
}
