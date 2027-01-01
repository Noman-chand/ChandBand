import Facebook from '@mui/icons-material/Facebook'
import Instagram from '@mui/icons-material/Instagram'
import WhatsApp from '@mui/icons-material/WhatsApp'
import YouTube from '@mui/icons-material/YouTube'
import { site } from '../../content/site.js'
import { questionLink } from '../../utils/whatsapp.js'
import TikTokIcon from './TikTokIcon.jsx'

// Each button takes the platform's own colour on hover.
const SOCIALS = [
  { label: 'Facebook', url: site.facebook, Icon: Facebook, hover: 'hover:bg-[#1877f2]' },
  {
    label: 'Instagram',
    url: site.instagram,
    Icon: Instagram,
    hover: 'hover:bg-linear-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]',
  },
  { label: 'TikTok', url: site.tiktok, Icon: TikTokIcon, hover: 'hover:bg-black' },
  { label: 'YouTube', url: site.youtube, Icon: YouTube, hover: 'hover:bg-[#ff0000]' },
  {
    label: 'WhatsApp',
    url: questionLink(),
    Icon: WhatsApp,
    hover: 'hover:bg-[#25d366]',
  },
]

// On the live site, links not filled in yet are hidden. While developing, they show faded.
const visible = SOCIALS.filter(({ url }) => url || import.meta.env.DEV)

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3" aria-label="Social media">
      {visible.map(({ label, url, Icon, hover }) => (
        <li key={label}>
          <a
            href={url || undefined}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={url ? label : `${label}: add the link in src/content/site.js`}
            className={`grid size-12 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition duration-300 hover:-translate-y-1 hover:ring-transparent motion-reduce:transition-none ${hover} ${url ? '' : 'opacity-40'}`}
          >
            <Icon className="text-[1.4rem]" />
          </a>
        </li>
      ))}
    </ul>
  )
}
