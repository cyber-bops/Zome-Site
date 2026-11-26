// Where the site sends people. Personal accounts live in the web app; merchants in the
// merchant dashboard.
export const APP = 'https://app.myzome.app'
export const PARTNERS = 'https://partners.myzome.app'

export const links = {
  personal: { start: `${APP}/sign-up`, signIn: `${APP}/sign-in`, careFund: `${APP}/care-fund?mode=public` },
  merchant: { start: `${PARTNERS}/sign-up`, signIn: `${PARTNERS}/sign-in`, dashboard: PARTNERS },
  support: 'support@myzome.app',
  privacy: 'privacy@myzome.app',
  social: { instagram: 'https://www.instagram.com/myzomeapp', x: 'https://x.com/myzomeapp', linkedin: 'https://www.linkedin.com/company/myzomeapp' },
}
