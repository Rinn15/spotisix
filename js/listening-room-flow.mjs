export function shouldCreateRoomInsteadOfJoining(code, error = null) {
  const normalizedCode = String(code || '').trim();
  return !/^[A-Z0-9]{6}$/i.test(normalizedCode) || error?.status === 404;
}
