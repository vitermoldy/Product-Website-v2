import { useState } from 'react'
import Forge from '@/components/ui/forge-hardware-hero'
import type { ForgeProps } from '@/components/ui/forge-hardware-hero'

/**
 * The page: the Forge hero with the original shop from the prompt's demo. The prompt embedded the bench photo,
 * the tool cut-outs and the fonts as base64; here they are served from public/ (fonts are declared in index.css).
 */

const asset = (file: string) => `${import.meta.env.BASE_URL}forge/${file}`

const BOARD_SRC = asset('bench.webp')

const TOOL_SRC = {
  drill: asset('tools/drill.webp'),
  bitset: asset('tools/bitset.webp'),
  auger: asset('tools/auger.webp'),
  square: asset('tools/square.webp'),
  pencil: asset('tools/pencil.webp'),
  handsaw: asset('tools/handsaw.webp'),
  springclamp: asset('tools/springclamp.webp'),
  hammer: asset('tools/hammer.webp'),
  barclamp: asset('tools/barclamp.webp'),
  fclamp: asset('tools/fclamp.webp'),
  glasses: asset('tools/glasses.webp')
}

const categories: NonNullable< ForgeProps['categories'] > = {
  power: { label: 'Power Tools', icon: 'drill', href: '#power-tools', blurb: 'Drills, drivers, bits and accessories.' },
  hand: { label: 'Hand Tools', icon: 'hammer', href: '#hand-tools', blurb: 'Hammers, saws and everyday essentials.' },
  measuring: { label: 'Measuring & Layout', icon: 'ruler', href: '#measuring', blurb: 'Squares, pencils and marking tools.' },
  clamps: { label: 'Clamps & Vises', icon: 'wrench', href: '#clamps', blurb: 'Spring, bar and F-clamps.' },
  safety: { label: 'Safety Gear', icon: 'glasses', href: '#safety', blurb: 'Eye, ear and breathing protection.' }
}

const tools: NonNullable< ForgeProps['tools'] > = {
  drill: { name: 'Cordless Drill', category: 'power', href: '#cordless-drill', box: [69.312, 37.242, 26.937, 41.276], image: TOOL_SRC.drill },
  bitset: { name: 'Driver Bit Set', category: 'power', href: '#driver-bits', box: [57.438, 52.158, 14.312, 25.235], image: TOOL_SRC.bitset },
  auger: { name: 'Auger Bit', category: 'power', href: '#auger-bit', box: [50.813, 41.276, 2.562, 36.961], image: TOOL_SRC.auger },
  square: { name: 'Try Square', category: 'measuring', href: '#try-square', box: [28.188, 59.193, 21.312, 40.15], image: TOOL_SRC.square },
  pencil: { name: "Carpenter's Pencil", category: 'measuring', href: '#pencil', box: [77.5, 27.767, 16.688, 3.565], image: TOOL_SRC.pencil },
  handsaw: { name: 'Hand Saw', category: 'hand', href: '#hand-saw', box: [43.625, 4.972, 50.438, 21.107], image: TOOL_SRC.handsaw },
  springclamp: { name: 'Spring Clamp', category: 'clamps', href: '#spring-clamp', box: [26.875, 3.471, 12.188, 30.394], image: TOOL_SRC.springclamp },
  hammer: { name: 'Claw Hammer', category: 'hand', href: '#claw-hammer', box: [9.938, 42.12, 18.25, 57.88], image: TOOL_SRC.hammer },
  barclamp: { name: 'Quick-Grip Bar Clamp', category: 'clamps', href: '#bar-clamp', box: [0, 4.221, 20.562, 95.779], image: TOOL_SRC.barclamp },
  fclamp: { name: 'F-Clamp', category: 'clamps', href: '#f-clamp', box: [60.312, 83.208, 32.875, 16.792], image: TOOL_SRC.fclamp },
  glasses: { name: 'Safety Glasses', category: 'safety', href: '#safety-glasses', box: [36.562, 45.028, 8.812, 29.644], image: TOOL_SRC.glasses }
}

const projects: NonNullable< ForgeProps['projects'] > = [
  { id: 'all', label: 'All tools', icon: 'layout-grid', tools: [], title: ['Build', 'Better', 'Every Day.'] },
  { id: 'shelf', label: 'Hang a shelf', icon: 'panel-top', tools: ['drill', 'bitset', 'square', 'pencil', 'glasses'], title: ['Hang It', 'Straight,', 'First Time.'] },
  { id: 'clamp', label: 'Glue-up & clamp', icon: 'wrench', tools: ['barclamp', 'fclamp', 'springclamp', 'hammer', 'square'], title: ['Joints', 'That Hold', 'For Good.'] },
  { id: 'cut', label: 'Cut to size', icon: 'scissors', tools: ['handsaw', 'square', 'pencil', 'springclamp', 'glasses'], title: ['Measure', 'Twice,', 'Cut Once.'] },
  { id: 'starter', label: 'First tool kit', icon: 'library', tools: ['hammer', 'drill', 'bitset', 'handsaw', 'square', 'pencil', 'glasses'], title: ['Your First', 'Toolkit,', 'Sorted.'] }
]

// The preview renderer photographs the page right after load with ?capture=1; it gets the settled hero (no splash, no entrance)
const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

export default function ForgeHardwareHeroDemo() {
  const [capture] = useState(isCapture)

  return (
    <Forge
      reducedMotion={capture ? true : undefined}
      brand={{ name: 'Forge', href: '#' }}
      nav={{
        links: [
          { label: 'Shop', href: '#shop' },
          { label: 'Categories', href: '#categories', menu: true },
          { label: 'Brands', href: '#brands' },
          { label: 'Deals', href: '#deals' },
          { label: 'Support', href: '#support' }
        ],
        search: { action: '#search', placeholder: 'Search tools, brands…' },
        account: { label: 'Account', href: '#account' },
        cart: { label: 'Cart', href: '#cart' },
        frostAfter: 12
      }}
      copy={{
        eyebrow: 'Tools for real progress',
        subtext: 'Quality tools, trusted brands, and everything you need to bring your ideas to life — at home or on the job.',
        primary: { label: 'Shop Tools', href: '#shop' },
        secondary: { label: 'Explore Categories', href: '#categories' },
        picker: 'What are you building?',
        hint: 'Tap any tool to add or remove it',
        trust: ['Trusted brands', 'Secure checkout', 'Expert support']
      }}
      categories={categories}
      categoryOrder={['power', 'hand', 'measuring', 'clamps', 'safety']}
      tools={tools}
      projects={projects}
      defaultProject='all'
      boardImage={{
        large: BOARD_SRC,
        small: BOARD_SRC,
        width: 1600,
        height: 1066,
        alt: 'A workbench with a cordless drill, bit set, saw, clamps, hammer, square, pencil and safety glasses laid out in rows'
      }}
    />
  )
}
