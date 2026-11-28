import './about-page.css';
import logoUrl from '../../../shared/assets/logo.jpeg';
import { TEAM_MEMBERS } from '../../../shared/config/team.js';

export function createAboutPage(): HTMLElement {
  const section = document.createElement('section');
  section.id = 'about-root';
  section.className = 'about-page';

  const hero = document.createElement('div');
  hero.className = 'about-page__hero';

  const heroHeader = document.createElement('div');
  heroHeader.className = 'about-page__hero-header';

  const logo = document.createElement('img');
  logo.className = 'about-page__logo';
  logo.src = logoUrl;
  logo.alt = 'Food Store logo';
  logo.width = 96;
  logo.height = 96;

  const title = document.createElement('h1');
  title.className = 'about-page__title';
  title.textContent = 'Food Store';

  heroHeader.append(logo, title);

  const description = document.createElement('p');
  description.className = 'about-page__description';
  description.textContent =
    'A curated online grocery store for fresh fruits, vegetables, dairy, artisan bakery, meat, and beverages with smart filtering and an interactive cart.';

  hero.append(heroHeader, description);

  const teamHeading = document.createElement('h2');
  teamHeading.className = 'about-page__subtitle';
  teamHeading.textContent = 'Project Team';

  const list = document.createElement('ul');
  list.className = 'team-list';

  TEAM_MEMBERS.forEach((member) => {
    const item = document.createElement('li');
    item.className = 'team-card';

    const nameEl = document.createElement('h3');
    nameEl.className = 'team-card__name';
    nameEl.textContent = member.displayName;

    const loginLink = document.createElement('a');
    loginLink.className = 'team-card__login';
    loginLink.href = member.githubUrl;
    loginLink.target = '_blank';
    loginLink.rel = 'noopener noreferrer';
    loginLink.textContent = `@${member.githubLogin}`;

    const contributionEl = document.createElement('p');
    contributionEl.className = 'team-card__contribution';
    const trimmedContribution = member.contribution.trim();
    contributionEl.textContent =
      trimmedContribution.length > 0
        ? trimmedContribution
        : 'Contribution details will be added before the final release.';

    item.append(nameEl, loginLink, contributionEl);
    list.append(item);
  });

  section.append(hero, teamHeading, list);
  return section;
}
