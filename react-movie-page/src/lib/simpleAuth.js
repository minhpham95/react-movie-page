// src/lib/simpleAuth.js

const USERS_STORAGE_KEY = 'netclone_users_db';
const CURRENT_USER_KEY = 'netclone_current_session';

export const getStoredUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Error reading user list:', err);
    return [];
  }
};

export const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.error('Error reading current session:', err);
    return null;
  }
};

export const registerUser = async (param1, param2, param3) => {
  await new Promise((resolve) => setTimeout(resolve, 200));

  let name, email, password;
  if (typeof param1 === 'object' && param1 !== null) {
    name = param1.name;
    email = param1.email;
    password = param1.password;
  } else {
    name = param1;
    email = param2;
    password = param3;
  }

  if (!email) throw new Error('Vui lòng nhập địa chỉ Email.');
  if (!password) throw new Error('Vui lòng nhập Mật khẩu.');

  const users = getStoredUsers();
  const normalizedEmail = String(email).trim().toLowerCase();
  const cleanName = name ? String(name).trim() : normalizedEmail.split('@')[0];

  const existingUser = users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (existingUser) {
    throw new Error('Email này đã được sử dụng. Vui lòng đăng nhập hoặc dùng email khác.');
  }

  const newUser = {
    id: 'user_' + Date.now(),
    name: cleanName,
    email: normalizedEmail,
    password: String(password),
    subscription: {
      plan: 'free',
      status: 'active',
      subscribedAt: null,
      maxResolution: '480p'
    },
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

  return newUser;
};

export const loginUser = async (param1, param2) => {
  await new Promise((resolve) => setTimeout(resolve, 200));

  let email, password;
  if (typeof param1 === 'object' && param1 !== null) {
    email = param1.email;
    password = param1.password;
  } else {
    email = param1;
    password = param2;
  }

  if (!email) throw new Error('Vui lòng nhập Email.');
  if (!password) throw new Error('Vui lòng nhập Mật khẩu.');

  const users = getStoredUsers();
  const normalizedEmail = String(email).trim().toLowerCase();

  const user = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail && String(u.password) === String(password)
  );

  if (!user) {
    throw new Error('Email hoặc mật khẩu không chính xác.');
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const updateUserSubscription = (planId) => {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const resolutionMap = {
    basic: '1080p Full HD',
    premium: '4K Ultra HD + HDR'
  };

  const updatedUser = {
    ...currentUser,
    subscription: {
      plan: planId,
      status: 'active',
      subscribedAt: new Date().toISOString(),
      maxResolution: resolutionMap[planId] || '1080p'
    }
  };

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));

  const users = getStoredUsers();
  const userIndex = users.findIndex((u) => u.id === currentUser.id);
  if (userIndex !== -1) {
    users[userIndex] = updatedUser;
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }

  return updatedUser;
};

export const isUserVIP = (user) => {
  if (!user || !user.subscription) return false;
  return user.subscription.plan === 'basic' || user.subscription.plan === 'premium';
};

export const simpleAuth = {
  getStoredUsers,
  getCurrentUser,
  registerUser,
  loginUser,
  logoutUser,
  updateUserSubscription,
  isUserVIP
};

export default simpleAuth;