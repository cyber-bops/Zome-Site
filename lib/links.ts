// Where the site sends people. Personal accounts live in the web app; organisations
// in Zome for Teams.
export const APP = 'https://app.myzome.app'
export const TEAMS = 'https://teams.myzome.app'

export const links = {
  personal: { start: `${APP}/sign-up`, signIn: `${APP}/sign-in`, careFund: `${APP}/care-fund?mode=public` },
  teams: { start: `${TEAMS}/sign-up`, signIn: `${TEAMS}/sign-in` },
  support: 'support@myzome.app',
  privacy: 'privacy@myzome.app',
  social: { instagram: 'https://www.instagram.com/myzomeapp', x: 'https://x.com/myzomeapp', linkedin: 'https://www.linkedin.com/company/myzomeapp' },
}
