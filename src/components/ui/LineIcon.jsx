import LINE from './icons/line.js'
import { SvgIcon } from './Icon.jsx'

// Line style (regular rounded) Flaticon UIcons, for the pages that use
// outline icons. weight="bold" gives the bold tick where one exists.
export default function LineIcon({ name, weight = 'regular', ...rest }) {
  const data = (weight === 'bold' && LINE[`${name}:bold`]) || LINE[name]
  if (!data) return null
  return <SvgIcon data={data} {...rest} />
}
