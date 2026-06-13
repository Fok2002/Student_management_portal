const STORAGE_KEY = 'student_portal_user'

export function login({ email, password }) {
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]')
  const found = users.find(u => u.email === email && u.password === password)
  if (found) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
    return found
  }
  return null
}

export function register(user) {
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]')
  user.id = Date.now()
  users.push(user)
  localStorage.setItem('mock_users', JSON.stringify(users))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  return user
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY)
}

export function getUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
}
