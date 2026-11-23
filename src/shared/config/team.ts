export interface TeamMember {
  readonly displayName: string;
  readonly githubLogin: string;
  readonly contribution: string;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    displayName: 'Viktor Petsko',
    githubLogin: 'vitiok2021',
    contribution: '',
  },
  {
    displayName: 'Yauheni Silkou',
    githubLogin: 'yauheni-silkou',
    contribution: '',
  },
];
