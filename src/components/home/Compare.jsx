import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { COMPARE } from '../../data/compare'
import { ROUTES } from '../../data/site'

// "Coding Media vs Freelancer vs Large Agency": a real table on wide screens
// and one card per row on phones (labels come from data-label).
export default function Compare() {
  const { columns, rows } = COMPARE
  return (
    <section className="section compare" aria-labelledby="compare-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="compare-title" className="section-head__title">
            Coding Media vs Freelancer vs <span className="text-accent">Large Agency</span>
          </h2>
          <p className="section-head__desc">
            A freelancer, a large agency and a team like ours each suit different projects. Compare them on what buyers usually ask about.
          </p>
        </Reveal>

        <div className="compare__wrap">
          <table className="compare__table">
            <caption className="sr-only">Coding Media compared with a freelancer and a large agency</caption>
            <thead>
              <tr>
                <td />
                {columns.map((c, i) => (
                  <th key={c} scope="col" className={i === 0 ? 'compare__us' : undefined}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={columns[i]} data-label={columns[i]} className={i === 0 ? 'compare__us' : undefined}>
                      {i === 0 && <Icon name="CheckCircle" size={18} />}
                      <span>{v}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cs-more">
          <Button to={ROUTES.contact} size="md">
            Get a Free Quote
            <Icon name="ArrowRight" size={18} />
          </Button>
        </div>
      </div>
    </section>
  )
}
