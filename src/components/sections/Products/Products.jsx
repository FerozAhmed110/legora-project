import './Products.css'

const products = [
  {
    name: 'aOS',
    tag: 'Platform',
    desc: 'The operating system for legal work. Connects every piece of information, communication, and execution into one intelligent system.',
    img: 'https://picsum.photos/seed/aos/600/340',
  },
  {
    name: 'Agent',
    tag: 'Automation',
    desc: 'Executes complex legal tasks end-to-end. Delegate research, drafting, and review workflows to an AI that works like a senior associate.',
    img: 'https://picsum.photos/seed/agent/600/340',
  },
  {
    name: 'Monitors',
    tag: 'Compliance',
    desc: 'Stay ahead of regulatory change. Monitors tracks legislation, case law, and regulatory updates across every jurisdiction you operate in.',
    img: 'https://picsum.photos/seed/monitors/600/340',
  },
  {
    name: 'Lists',
    tag: 'Coming soon',
    desc: 'Organise and connect legal work across matters, clients, and teams. A smarter way to manage the flow of every engagement.',
    img: 'https://picsum.photos/seed/lists/600/340',
    soon: true,
  },
]

export default function Products() {
  return (
    <section className="products-section">
        <div className="products-header">
          <h6 className="section-headline">Precedent highlights</h6>
          <p className="section-sub">
            On May 7, we hosted Precedent in London, our annual summit on the future of law and AI. We gathered some of the most influential voices in the industry, and unveiled our latest product innovations.
          </p>
        </div>
        <div className="products-grid">
          {products.map(p => (
            <div className={`product-card ${p.soon ? 'product-card--soon' : ''}`} key={p.name}>
              <div className="product-card-img">
                <img src={p.img} alt={p.name} />
              </div>
              <div className="product-card-body">
                <div className="product-card-top">
                  <span className="product-tag">{p.tag}</span>
                  {p.soon && <span className="product-badge">Soon</span>}
                </div>
                <h3 className="product-name">{p.name}</h3>
                <p className="product-desc">{p.desc}</p>
                {!p.soon && (
                  <a href="#" className="product-link">
                    Learn more
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
    </section>
  )
}
