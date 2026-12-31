export const ROUTES = [
  '#/splash',
  '#/onboarding',
  '#/login',
  '#/dashboard',
  '#/lessons',
  '#/practice',
  '#/quiz',
  '#/examples',
  '#/notes',
  '#/profile'
];

export class AppRouter {
  constructor({ isAuthenticated = () => false, onNavigate = () => {} } = {}) {
    this.isAuthenticated = isAuthenticated;
    this.onNavigate = onNavigate;
    this.currentRoute = '#/splash';
  }

  navigate(route) {
    const target = ROUTES.includes(route) ? route : '#/dashboard';
    const isPublic = target === '#/splash' || target === '#/onboarding' || target === '#/login';
    const resolved = !isPublic && !this.isAuthenticated() ? '#/login' : target;
    this.currentRoute = resolved;
    this.onNavigate(resolved);
    return resolved;
  }

  getCurrentRoute() {
    return this.currentRoute;
  }
}
