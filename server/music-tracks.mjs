export function buildPublishedTrackFilter({ query = '', uploaderId = '' } = {}) {
  const filter = { status: 'published' };
  const accountId = String(uploaderId || '').trim();
  const searchQuery = String(query || '').trim();

  if (accountId) {
    if (accountId.length > 128 || /[/\\\s]/.test(accountId)) {
      throw new Error('Tài khoản đăng nhạc không hợp lệ.');
    }
    filter.uploader_id = accountId;
  }

  if (searchQuery) {
    const escapedQuery = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').slice(0, 100);
    filter.$or = [
      { title: { $regex: escapedQuery, $options: 'i' } },
      { artist: { $regex: escapedQuery, $options: 'i' } },
    ];
  }

  return filter;
}
