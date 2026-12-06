import FILL from './icons/fill.js'

// Every icon on the site is a flat SVG from one family: Flaticon UIcons (free
// licence, credited in the footer), solid rounded style. Line style icons come
// from LineIcon.jsx, loaded only on the pages that use them. Never use text,
// emoji, letters or icon fonts as icons. To add an icon, add it to
// scripts/uicons/map.py and regenerate icons/fill.js and icons/line.js.

export function SvgIcon({ data, size = 24, className = '', ...rest }) {
  const [w, h, d] = data
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={d} />
    </svg>
  )
}

export default function Icon({ name, weight = 'fill', ...rest }) {
  const data = (weight === 'bold' && FILL[`${name}:bold`]) || FILL[name]
  if (!data) return null
  return <SvgIcon data={data} {...rest} />
}
