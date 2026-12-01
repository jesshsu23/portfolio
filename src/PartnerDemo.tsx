import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './PartnerDemo.css'

const base = import.meta.env.BASE_URL
const W = 1440
const H = 1040

export type PartnerDemoText = { label: string; stages: string[]; play: string; pause: string }

type Client = { id: string; company: string; contact: string; phone: string; mobile: string; email: string; fresh?: boolean }
type Domain = { id: string; company: string; domain: string; modified: string; by: string; fresh?: boolean }
type Scan = { id: string; company: string; domain: string; latest: string; schedule: string; next: string; fresh?: boolean }
type Report = { id: string; company: string; domain: string; point: string; setting: string; start: string; end: string; status: 'Success' | 'Fail' | 'Scanning'; fresh?: boolean }

// Invented companies: the walkthrough needs believable variety, not real customers.
const CLIENTS: Client[] = [
  { id: '1008', company: 'Lumera Biotech', contact: 'Grace Chen', phone: '02-2796-3180', mobile: '0912-345-108', email: 'grace@lumerabio.com' },
  { id: '1007', company: 'Kaishin Logistics', contact: 'Jason Wu', phone: '03-358-2274', mobile: '0933-871-562', email: 'jason.wu@kaishin.co' },
  { id: '1006', company: 'Yuanhe Financial', contact: 'Emily Huang', phone: '02-8771-4096', mobile: '0921-660-437', email: 'emily@yuanhefin.com' },
  { id: '1005', company: 'Tidewell Hotels', contact: 'Andy Tsai', phone: '07-536-8812', mobile: '0958-204-719', email: 'andy@tidewell.com' },
  { id: '1004', company: 'Brightloop Education', contact: 'Vivian Liu', phone: '04-2328-5571', mobile: '0972-118-365', email: 'vivian@brightloop.io' },
  { id: '1003', company: 'Songbo Electronics', contact: 'Eric Chang', phone: '03-577-9034', mobile: '0910-492-853', email: 'eric@songbo.com' },
  { id: '1002', company: 'Greenfold Retail', contact: 'Tina Hsu', phone: '02-2545-7620', mobile: '0935-706-241', email: 'tina.hsu@greenfold.co' },
  { id: '1001', company: 'Novaterra Energy', contact: 'Mark Yang', phone: '06-213-4458', mobile: '0988-327-590', email: 'mark@novaterra.com' },
]

const DOMAINS: Domain[] = [
  { id: '1008', company: 'Lumera Biotech', domain: 'www.lumerabio.com', modified: '2022-03-14 10:24', by: 'Tara' },
  { id: '1007', company: 'Kaishin Logistics', domain: 'portal.kaishin.co', modified: '2022-03-09 16:02', by: 'Tara' },
  { id: '1006', company: 'Yuanhe Financial', domain: 'www.yuanhefin.com', modified: '2022-02-25 11:47', by: 'Ray' },
  { id: '1005', company: 'Tidewell Hotels', domain: 'booking.tidewell.com', modified: '2022-02-18 09:30', by: 'Tara' },
  { id: '1004', company: 'Brightloop Education', domain: 'app.brightloop.io', modified: '2022-01-27 14:15', by: 'Mina' },
]

const SCANS: Scan[] = [
  { id: '1008', company: 'Lumera Biotech', domain: 'www.lumerabio.com', latest: '2022-03-15 15:00', schedule: 'Every Tuesday', next: '2022-03-22 15:00' },
  { id: '1007', company: 'Kaishin Logistics', domain: 'portal.kaishin.co', latest: '2022-03-11 09:00', schedule: 'Every Friday', next: '2022-03-18 09:00' },
  { id: '1006', company: 'Yuanhe Financial', domain: 'www.yuanhefin.com', latest: '2022-03-01 02:00', schedule: 'Monthly, 1st', next: '2022-04-01 02:00' },
  { id: '1005', company: 'Tidewell Hotels', domain: 'booking.tidewell.com', latest: '2022-03-14 23:30', schedule: 'Every Monday', next: '2022-03-21 23:30' },
  { id: '1004', company: 'Brightloop Education', domain: 'app.brightloop.io', latest: '2022-02-28 18:00', schedule: 'Not scheduled', next: '—' },
]

const REPORTS: Report[] = [
  { id: '1008', company: 'Lumera Biotech', domain: 'www.lumerabio.com', point: 'Standard', setting: 'Auto Scan', start: '2022-03-15 15:00', end: '2022-03-15 16:12', status: 'Success' },
  { id: '1007', company: 'Kaishin Logistics', domain: 'portal.kaishin.co', point: 'Trial', setting: 'Manual Scan', start: '2022-03-11 09:00', end: '2022-03-11 09:04', status: 'Fail' },
  { id: '1005', company: 'Tidewell Hotels', domain: 'booking.tidewell.com', point: 'Standard', setting: 'Auto Scan', start: '2022-03-14 23:30', end: '2022-03-15 00:41', status: 'Success' },
  { id: '1006', company: 'Yuanhe Financial', domain: 'www.yuanhefin.com', point: 'Standard', setting: 'Auto Scan', start: '2022-03-01 02:00', end: '2022-03-01 03:26', status: 'Success' },
]

// The client the walkthrough creates, scans and reports on.
const NEW = { id: '1009', company: 'Orvia Cloud Systems', biz: '54873216', last: 'Hsieh', first: 'Alan', phone: '02-2720-6638', mobile: '928-417-305', email: 'alan@orviacloud.com', domain: 'www.orviacloud.com' }

type Page = 'clients' | 'domains' | 'scan' | 'reports'
type Modal = null | 'client' | 'domain' | 'scan' | 'download'

type S = {
  page: Page
  modal: Modal
  stage: number
  form: Record<string, string>
  focus: string
  clients: Client[]
  domains: Domain[]
  scans: Scan[]
  reports: Report[]
  checked: boolean
  standard: boolean
  points: number
  cursor: [number, number]
  press: number
}

const initial = (): S => ({
  page: 'clients',
  modal: null,
  stage: 0,
  form: {},
  focus: '',
  clients: CLIENTS,
  domains: DOMAINS,
  scans: SCANS,
  reports: REPORTS,
  checked: false,
  standard: false,
  points: 235,
  cursor: [820, 620],
  press: 0,
})

const NAV: { key: Page | 'x1' | 'x2' | 'x3' | 'x4'; label: string; icon: ReactNode }[] = [
  { key: 'clients', label: 'Client List', icon: <path d="M9 11a3 3 0 100-6 3 3 0 000 6zm7 0a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM3 18c0-2.8 2.7-4.5 6-4.5s6 1.700 6 4.500V19H3zm13.500-4.300c2.500.200 4.500 1.600 4.500 3.800V19h-4" fill="currentColor" stroke="none" /> },
  { key: 'domains', label: 'Domains', icon: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.500 2.500 3.500 5.500 3.500 9S14.500 18.500 12 21c-2.500-2.500-3.500-5.500-3.500-9S9.500 5.500 12 3z" /> },
  { key: 'scan', label: 'Scan', icon: <path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4M3 12h18" /> },
  { key: 'reports', label: 'Reports', icon: <path d="M7 3h7l4 4v14H7zM14 3v4h4" /> },
  { key: 'x1', label: 'Points', icon: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM10 16V8h2.500a2.500 2.500 0 010 5H10" /> },
  { key: 'x2', label: 'Incident Report', icon: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7.500v5.500M12 16.200v.300" /> },
  { key: 'x3', label: 'Activity Log', icon: <path d="M4 12a8 8 0 108-8 8 8 0 00-6.500 3.400M5 4v3.500h3.500M12 8v4.500l3 1.500" /> },
  { key: 'x4', label: 'Release Notes', icon: <path d="M8 4h11v13H8zM5 7v13h11M11 10.500l2 2 3.500-4" /> },
]

const TITLES: Record<Page, string> = { clients: 'Client List', domains: 'Domain', scan: 'Scan', reports: 'Reports' }

const Check = ({ on, t }: { on?: boolean; t?: string }) => <i className={on ? 'pp-check is-on' : 'pp-check'} data-t={t} />
const Sort = () => <i className="pp-sort" />
const EditIcon = () => (
  <svg className="pp-ico" viewBox="0 0 24 24">
    <path d="M11 5H5v14h14v-6M17.500 3.500l3 3L12 15l-3.500.500L9 12z" />
  </svg>
)

// An auto-playing walkthrough of the Partner Portal's core task, rebuilt in
// markup so the table data can be realistic. Visitors watch; nothing is clickable.
export default function PartnerDemo({ text }: { text: PartnerDemoText }) {
  const view = useRef<HTMLDivElement>(null)
  const stageEl = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0.5)
  const [s, setS] = useState(initial)
  const [paused, setPaused] = useState(() => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  const live = useRef({ paused, visible: false, k })

  useEffect(() => {
    live.current.paused = paused
  }, [paused])
  useEffect(() => {
    live.current.k = k
  }, [k])

  useEffect(() => {
    const el = view.current
    if (!el) return
    const ro = new ResizeObserver(() => setK(el.clientWidth / W))
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => (live.current.visible = e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    let dead = false
    const raw = (ms: number) => new Promise((r) => setTimeout(r, ms))
    // Every wait holds while the demo is paused or scrolled out of view.
    const wait = async (ms: number) => {
      await raw(ms)
      while (!dead && (live.current.paused || !live.current.visible)) await raw(160)
      if (dead) throw new Error('stopped')
    }
    const set = (p: Partial<S> | ((s: S) => Partial<S>)) => setS((cur) => ({ ...cur, ...(typeof p === 'function' ? p(cur) : p) }))
    const move = async (t: string) => {
      await wait(60)
      const el = stageEl.current?.querySelector(`[data-t="${t}"]`)
      const st = stageEl.current?.getBoundingClientRect()
      if (!el || !st) return
      const r = el.getBoundingClientRect()
      const x = (r.left + Math.min(r.width / 2, 110 * live.current.k) - st.left) / live.current.k
      const y = (r.top + r.height / 2 - st.top) / live.current.k
      set({ cursor: [x, y] })
      await wait(620)
    }
    const click = async (t: string) => {
      await move(t)
      set((c) => ({ press: c.press + 1 }))
      await wait(260)
    }
    const type = async (field: string, value: string) => {
      await click(field)
      set({ focus: field })
      for (let i = 1; i <= value.length; i++) {
        set((c) => ({ form: { ...c.form, [field]: value.slice(0, i) } }))
        await wait(34)
      }
      await wait(140)
    }

    const run = async () => {
      for (;;) {
        set(initial())
        await wait(1400)

        // 1 Create the client
        await click('primary')
        set({ modal: 'client' })
        await wait(500)
        await type('company', NEW.company)
        await type('biz', NEW.biz)
        await type('last', NEW.last)
        await type('first', NEW.first)
        await type('phone', NEW.phone)
        await type('mobile', NEW.mobile)
        await type('email', NEW.email)
        set({ focus: '' })
        await click('submit')
        set((c) => ({
          modal: null,
          clients: [{ id: NEW.id, company: NEW.company, contact: `${NEW.first} ${NEW.last}`, phone: NEW.phone, mobile: `0${NEW.mobile}`, email: NEW.email, fresh: true }, ...c.clients],
        }))
        await wait(1500)

        // 2 Add its domain
        await click('nav-domains')
        set({ page: 'domains', stage: 1, form: {} })
        await wait(700)
        await click('primary')
        set({ modal: 'domain' })
        await wait(500)
        await type('domain', NEW.domain)
        await type('poc', `${NEW.first} ${NEW.last}`)
        set({ focus: '' })
        await click('submit')
        set((c) => ({
          modal: null,
          domains: [{ id: NEW.id, company: NEW.company, domain: NEW.domain, modified: '2022-03-16 10:42', by: 'Tara', fresh: true }, ...c.domains],
          scans: [{ id: NEW.id, company: NEW.company, domain: NEW.domain, latest: '—', schedule: 'Not scheduled', next: '—' }, ...c.scans],
        }))
        await wait(1500)

        // 3 Pick the domain to scan
        await click('nav-scan')
        set({ page: 'scan', stage: 2 })
        await wait(700)
        await click('row-check')
        set({ checked: true })
        await wait(500)

        // 4 Start the scan
        await click('primary')
        set({ modal: 'scan', stage: 3 })
        await wait(900)
        await click('standard')
        set({ standard: true })
        await wait(400)
        await click('submit')
        set((c) => ({
          modal: null,
          checked: false,
          points: c.points - 1,
          scans: c.scans.map((r, i) => (i ? r : { ...r, latest: 'Scanning…', fresh: true })),
          reports: [{ id: NEW.id, company: NEW.company, domain: NEW.domain, point: 'Standard', setting: 'Manual Scan', start: '2022-03-16 10:45', end: '—', status: 'Scanning', fresh: true }, ...c.reports],
        }))
        await wait(1500)

        // 5 Collect the report
        await click('nav-reports')
        set({ page: 'reports', stage: 4 })
        await wait(1900)
        set((c) => ({ reports: c.reports.map((r, i) => (i ? r : { ...r, end: '2022-03-16 11:58', status: 'Success' })) }))
        await wait(900)
        await click('row-check')
        set({ checked: true })
        await wait(400)
        await click('primary')
        set({ modal: 'download' })
        await wait(1100)
        await click('submit')
        set({ modal: null, checked: false })
        await wait(2200)
      }
    }
    run().catch(() => {})
    return () => {
      dead = true
    }
  }, [])

  const f = (key: string, label: string, opts: { req?: boolean; span?: number; select?: string; tall?: boolean; prefix?: string } = {}) => (
    <label className="pp-field" style={opts.span ? { gridColumn: `span ${opts.span}` } : undefined}>
      <span>
        {label}
        {opts.req && <em> ＊</em>}
      </span>
      <b className={[s.focus === key ? 'is-focus' : '', opts.tall ? 'is-tall' : '', opts.select ? 'is-select' : ''].join(' ')} data-t={key}>
        {opts.prefix && <i className="pp-prefix">{opts.prefix}</i>}
        {opts.select ?? s.form[key] ?? ''}
        {s.focus === key && <i className="pp-caret" />}
      </b>
    </label>
  )

  const primary =
    s.page === 'clients' ? (
      <span className="pp-btn is-navy" data-t="primary">
        ＋ Create
      </span>
    ) : s.page === 'domains' ? (
      <span className="pp-btn is-navy" data-t="primary">
        ＋ Domain
      </span>
    ) : s.page === 'scan' ? (
      <span className={s.checked ? 'pp-btn is-blue' : 'pp-btn is-blue is-off'} data-t="primary">
        Scan
      </span>
    ) : (
      <span className={s.checked ? 'pp-btn is-navy is-pill' : 'pp-btn is-navy is-pill is-off'} data-t="primary">
        ↓ Download
      </span>
    )

  const row = (i: number, fresh: boolean | undefined, off = false) =>
    ['pp-tr', i === 0 && s.checked ? 'is-sel' : '', fresh ? 'is-fresh' : '', off ? 'is-dim' : ''].join(' ')

  return (
    <figure className="cs-proto pp">
      <div className="cs-proto-win">
        <div className="cs-proto-bar">
          <span className="cs-proto-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="cs-proto-title" aria-hidden="true">
            Cymetrics Partner Portal
          </span>
          <button type="button" className="pp-toggle" onClick={() => setPaused((p) => !p)} aria-label={paused ? text.play : text.pause}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {paused ? <path d="M8 5l11 7-11 7z" /> : <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" />}
            </svg>
          </button>
        </div>
        <div className="pp-view" ref={view} role="img" aria-label={text.label} style={{ aspectRatio: `${W} / ${H}` }}>
          <div className="pp-stage" ref={stageEl} style={{ width: W, height: H, transform: `scale(${k})` }}>
            <aside className="pp-side">
              <img src={`${base}works/cymetrics/pp-logo.png`} alt="" width="148" height="40" />
              {NAV.map((n) => (
                <span key={n.key} className={n.key === s.page ? 'pp-nav is-on' : 'pp-nav'} data-t={`nav-${n.key}`}>
                  <svg className="pp-ico" viewBox="0 0 24 24">
                    {n.icon}
                  </svg>
                  {n.label}
                </span>
              ))}
            </aside>
            <header className="pp-head">
              <strong>Sentra Security</strong>
              <span>Standard Member</span>
              <i className="pp-coin">S</i>
              <b key={s.points} className={s.points < 235 ? 'pp-pts is-bump' : 'pp-pts'}>
                {s.points}
              </b>
              <i className="pp-coin is-t">T</i>
              <b className="pp-pts">318</b>
              <img src={`${base}works/cymetrics/pp-avatar.png`} alt="" width="34" height="34" />
              <b>Tara</b>
              <i className="pp-chev" />
            </header>
            <main className="pp-main" key={s.page}>
              <h4>{TITLES[s.page]}</h4>
              <div className="pp-tools">
                {(s.page === 'clients' || s.page === 'domains') && <span className="pp-del">Delete</span>}
                {primary}
              </div>
              {s.page === 'clients' && (
                <div className="pp-table is-clients">
                  <div className="pp-th">
                    <Check />
                    <span>Client ID</span>
                    <span>
                      Company <Sort />
                    </span>
                    <span>
                      Contact person <Sort />
                    </span>
                    <span>Company phone</span>
                    <span>Mobile</span>
                    <span>Email</span>
                    <span />
                  </div>
                  {s.clients.map((c, i) => (
                    <div key={c.id} className={row(-1 - i, c.fresh)}>
                      <Check />
                      <span>{c.id}</span>
                      <strong>{c.company}</strong>
                      <span>{c.contact}</span>
                      <span>{c.phone}</span>
                      <span>{c.mobile}</span>
                      <span>{c.email}</span>
                      <span className="pp-acts">
                        <i className="pp-btn is-blue is-sm">View More</i>
                        <EditIcon />
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {s.page === 'domains' && (
                <div className="pp-table is-domains">
                  <div className="pp-th">
                    <Check />
                    <span>
                      Client ID <Sort />
                    </span>
                    <span>
                      Company <Sort />
                    </span>
                    <span>
                      Domain <Sort />
                    </span>
                    <span>Last Modified</span>
                    <span>Modifier</span>
                    <span />
                  </div>
                  {s.domains.map((d, i) => (
                    <div key={d.id} className={row(-1 - i, d.fresh)}>
                      <Check />
                      <span>{d.id}</span>
                      <strong>{d.company}</strong>
                      <span>{d.domain}</span>
                      <span>{d.modified}</span>
                      <span>{d.by}</span>
                      <span className="pp-acts">
                        <EditIcon />
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {s.page === 'scan' && (
                <div className="pp-table is-scan">
                  <div className="pp-th">
                    <Check />
                    <span>
                      Client ID <Sort />
                    </span>
                    <span>
                      Company <Sort />
                    </span>
                    <span>
                      Domain <Sort />
                    </span>
                    <span>
                      Latest Scan Time <Sort />
                    </span>
                    <span>Auto Scan Schedule</span>
                    <span>
                      Next Auto Scan <Sort />
                    </span>
                  </div>
                  {s.scans.map((d, i) => (
                    <div key={d.id} className={row(i, d.fresh)}>
                      <Check on={i === 0 && s.checked} t={i === 0 ? 'row-check' : undefined} />
                      <span>{d.id}</span>
                      <strong>{d.company}</strong>
                      <span>{d.domain}</span>
                      <span>{d.latest}</span>
                      <span>{d.schedule}</span>
                      <span>
                        {d.next} <i className="pp-cal" />
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {s.page === 'reports' && (
                <div className="pp-table is-reports">
                  <div className="pp-th">
                    <Check />
                    <span>
                      Client ID <Sort />
                    </span>
                    <span>
                      Company <Sort />
                    </span>
                    <span>
                      Domain <Sort />
                    </span>
                    <span>Point Type</span>
                    <span>Scan Setting</span>
                    <span>Scan Start Time</span>
                    <span>Scan End Time</span>
                    <span>Status</span>
                  </div>
                  {s.reports.map((d, i) => (
                    <div key={d.id + d.start} className={row(i, d.fresh && d.status === 'Scanning', d.status !== 'Success')}>
                      <Check on={i === 0 && s.checked} t={i === 0 ? 'row-check' : undefined} />
                      <span>{d.id}</span>
                      <strong>{d.company}</strong>
                      <span>{d.domain}</span>
                      <span>{d.point}</span>
                      <span>{d.setting}</span>
                      <span>{d.start}</span>
                      <span>{d.end}</span>
                      <span key={d.status} className={`pp-status is-${d.status.toLowerCase()}`}>
                        {d.status}
                        {d.status === 'Scanning' && <i className="pp-spin" />}
                        {d.status === 'Success' && (
                          <svg className="pp-ico" viewBox="0 0 24 24">
                            <path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </main>

            {s.modal && (
              <div className="pp-dim">
                {s.modal === 'client' && (
                  <div className="pp-modal is-client">
                    <i className="pp-x" />
                    <h5>Create New Client</h5>
                    <div className="pp-form">
                      {f('company', 'Company Name', { req: true, span: 3 })}
                      {f('biz', 'Business ID', { req: true, span: 3 })}
                      {f('last', 'Contact Last Name', { span: 3 })}
                      {f('first', 'Contact First Name', { span: 3 })}
                      {f('phone', 'Company Phone', { span: 3 })}
                      {f('mobile', 'Mobile', { span: 3, prefix: '+886' })}
                      {f('owner', 'Account Manager', { span: 3 })}
                      {f('email', 'Client Email', { req: true, span: 3 })}
                      {f('country', 'Country / Region', { span: 2, select: 'Taiwan' })}
                      {f('city', 'City', { span: 2, select: 'Taipei' })}
                      {f('zip', 'Postal Code', { span: 2 })}
                      {f('addr1', 'Address 1', { span: 6 })}
                      {f('addr2', 'Address 2', { span: 6 })}
                      {f('note', 'Notes', { span: 6, tall: true })}
                    </div>
                    <div className="pp-actions">
                      <span className="pp-big">Cancel</span>
                      <span className="pp-big is-fill" data-t="submit">
                        Create
                      </span>
                    </div>
                  </div>
                )}
                {s.modal === 'domain' && (
                  <div className="pp-modal">
                    <i className="pp-x" />
                    <h5>Add Domain</h5>
                    <div className="pp-form">
                      {f('dcompany', 'Company', { span: 6, select: `${NEW.id} ${NEW.company}` })}
                      {f('domain', 'Domain', { span: 6 })}
                      {f('poc', 'POC name', { span: 6 })}
                    </div>
                    <div className="pp-actions">
                      <span className="pp-big">Cancel</span>
                      <span className="pp-big is-fill" data-t="submit">
                        Create
                      </span>
                    </div>
                  </div>
                )}
                {s.modal === 'scan' && (
                  <div className="pp-modal">
                    <i className="pp-x" />
                    <h5>Scan setting</h5>
                    <p className="pp-lede">
                      There is <em>1</em> domain to scan. It will consume <em>1</em> point.
                    </p>
                    <div className="pp-points">
                      <span>Point type to use:</span>
                      <span data-t="standard">
                        <Check on={s.standard} /> Standard Points
                      </span>
                      <small>235 points available</small>
                      <span />
                      <span>
                        <Check /> Trial Points
                      </span>
                      <small>318 points available</small>
                    </div>
                    <p className="pp-ack">
                      By clicking on “Scan”, you acknowledge the scan process will
                      <br />
                      begin and the point will be deducted.
                    </p>
                    <div className="pp-actions is-center">
                      <span className="pp-big">Cancel</span>
                      <span className="pp-big is-fill" data-t="submit">
                        Scan
                      </span>
                    </div>
                  </div>
                )}
                {s.modal === 'download' && (
                  <div className="pp-modal is-dl">
                    <i className="pp-x" />
                    <h5>Download Report</h5>
                    <div className="pp-dl">
                      <span>Report Name:</span>
                      <b>Orvia_03/16/2022</b>
                      <span>Language:</span>
                      <span>
                        <i className="pp-chip is-on">English</i>
                        <i className="pp-chip">中文</i>
                      </span>
                      <span>Format:</span>
                      <span>
                        <i className="pp-chip is-on">PDF</i>
                      </span>
                    </div>
                    <div className="pp-dl-foot">
                      <span className="pp-btn is-blue is-pill" data-t="submit">
                        Download
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <span className="pp-cursor" style={{ transform: `translate(${s.cursor[0]}px, ${s.cursor[1]}px)` }}>
              <i key={s.press} className={s.press ? 'pp-ring is-go' : 'pp-ring'} />
              <svg viewBox="0 0 24 24">
                <path d="M5 3l14 8.500-6.200 1.400L9.600 19z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <ol className="pp-stages" aria-hidden="true">
        {text.stages.map((t, i) => (
          <li key={t} className={i === s.stage ? 'is-on' : i < s.stage ? 'is-done' : ''}>
            <i>{i + 1}</i>
            {t}
          </li>
        ))}
      </ol>
    </figure>
  )
}
