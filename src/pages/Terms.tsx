import { terms, TERMS_DATE } from '../data/terms'
import { Page } from '../ui'

export const Terms = () => (
  <Page title="Terms and disclaimer" back={{ to: '/', label: 'Home' }}>
    <p><strong>Draft, {TERMS_DATE}.</strong> A lawyer has not reviewed these terms yet.</p>
    {terms.map((t) => <section key={t.title}><h2>{t.title}</h2>{t.text.map((x) => <p key={x}>{x}</p>)}</section>)}
  </Page>
)
