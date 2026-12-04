import { pbkdf2, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import bcrypt from 'bcryptjs';

const pbkdf2Async = promisify(pbkdf2);
const bcryptRounds = 12;

export async function hashPassword(password) {
  return {
    passwordHash: await bcrypt.hash(password, bcryptRounds),
    passwordAlgorithm: 'bcrypt',
  };
}

export async function verifyPassword(password, user) {
  if (typeof user.passwordHash !== 'string') return false;
  if (user.passwordAlgorithm === 'bcrypt' || /^\$2[aby]\$/.test(user.passwordHash)) {
    try {
      return await bcrypt.compare(password, user.passwordHash);
    } catch {
      return false;
    }
  }

  try {
    const hash = await pbkdf2Async(
      password,
      Buffer.from(user.passwordSalt, 'base64'),
      Number(user.passwordIterations) || 210000,
      32,
      'sha256',
    );
    const expected = Buffer.from(user.passwordHash, 'base64');
    return hash.length === expected.length && timingSafeEqual(hash, expected);
  } catch {
    return false;
  }
}
