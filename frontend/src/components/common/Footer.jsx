import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-black/40 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-3 gap-8 text-center sm:text-left">
        <div>
          <h3 className="font-heading text-gold tracking-widest text-sm mb-3">Sacred Sikkim</h3>
          <p className="text-parchment/40 text-xs font-body leading-relaxed">
            Digitizing the spiritual heritage of Sikkim's ancient monasteries for the world to explore.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-gold/60 tracking-widest text-xs mb-3 uppercase">Explore</h4>
          <ul className="space-y-2">
            {[['/', 'Home'], ['/explore', 'All Monasteries'], ['/festivals', 'Festivals']].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-parchment/50 text-xs font-body hover:text-gold transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-gold/60 tracking-widest text-xs mb-3 uppercase">Districts</h4>
          <p className="text-parchment/40 text-xs font-body leading-loose">
            East Sikkim · West Sikkim<br />North Sikkim · South Sikkim
          </p>
        </div>
      </div>
      <p className="text-center text-parchment/20 text-xs font-body mt-8">
        © {new Date().getFullYear()} Sacred Sikkim · Built with 🙏 for Sikkim Tourism
      </p>
    </footer>
  );
}
