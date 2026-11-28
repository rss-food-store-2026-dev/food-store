export interface TeamMember {
  readonly displayName: string;
  readonly githubLogin: string;
  readonly githubUrl: string;
  readonly contribution: string;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    displayName: 'Viktor Petsko',
    githubLogin: 'vitiok2021',
    githubUrl: 'https://github.com/Vitiok2021',
    contribution:
      'Vite configuration, product entity model and dataset, shopping cart state management (Observer pattern, promo codes, localStorage persistence), and interactive cart widget UI.',
  },
  {
    displayName: 'Yauheni Silkou',
    githubLogin: 'yauheni-silkou',
    githubUrl: 'https://github.com/Yauheni-Silkou',
    contribution:
      'Project tooling setup (TypeScript, ESLint, Prettier, Husky), FSD base layout, header navigation, About page, product catalog UI with search and category/price filtering, cart store integration, and visual design system.',
  },
];
