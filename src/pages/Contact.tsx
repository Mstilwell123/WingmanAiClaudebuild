import { useEffect, useState } from 'react'
import { deleteContact, getContact, saveContact, type Contact } from '../lib/db'
import { CallButton } from '../ui'

/** One trusted contact, kept only on this device, used only to open the dialer. */
export function ContactButton() {
  const [c, setC] = useState<Contact>()
  const [edit, setEdit] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [msg, setMsg] = useState('')
  useEffect(() => { getContact().then(setC).catch(() => {}) }, [])
  const valid = name.trim() && phone.replace(/\D/g, '').length >= 7
  if (edit) return (
    <form className="card" onSubmit={async (e) => {
      e.preventDefault()
      if (!valid) return setMsg('Add a name and a full phone number.')
      const next = { name: name.trim(), phone: phone.replace(/[^\d+]/g, '') }
      try { await saveContact(next); setC(next); setEdit(false); setMsg('') } catch { setMsg('Could not save on this device.') }
    }}>
      <h2 style={{ marginTop: 0 }}>Your trusted contact</h2><p>Saved only on this device. The app never contacts them for you.</p>
      <label htmlFor="cn">Name</label><input id="cn" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
      <label htmlFor="cp">Phone number</label><input id="cp" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="off" />
      <p role="alert" className="saved">{msg}</p>
      <div className="row"><button className="btn">Save contact</button><button type="button" className="btn second" onClick={() => setEdit(false)}>Cancel</button>
        {c && <button type="button" className="btn second" onClick={async () => { await deleteContact(); setC(undefined); setEdit(false) }}>Delete contact</button>}</div>
    </form>
  )
  const start = () => { setName(c?.name ?? ''); setPhone(c?.phone ?? ''); setEdit(true) }
  return c ? (
    <div className="row" style={{ margin: 0 }}><CallButton tel={c.phone} className="btn second">Call My Wingman: {c.name}</CallButton><button className="btn second" onClick={start}>Change</button></div>
  ) : <button className="btn second big" onClick={start}>Add someone you trust to call</button>
}
