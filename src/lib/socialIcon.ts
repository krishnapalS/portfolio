import { GitHubIcon, LinkedInIcon, XIcon } from '../components/Icons'

export function socialIcon(label: string) {
  if (label === 'GitHub') return GitHubIcon
  if (label === 'LinkedIn') return LinkedInIcon
  return XIcon
}
