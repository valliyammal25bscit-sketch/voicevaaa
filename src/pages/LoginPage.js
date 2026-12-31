import { renderNavbar } from '../components/Navbar.js';

export function createLoginPage() {
  return {
    id: 'login-page',
    route: '#/login',
    render() {
      return `${renderNavbar({ title: 'Voicevaaa — Sign In' })}<section class="login-page"></section>`;
    }
  };
}
