const GALLERY_ITEMS = [
  { id: '1', title: 'Libreta Floral', category: 'Costura Copta' },
  { id: '2', title: 'Diario de Viaje', category: 'Costura Copta' },
  { id: '3', title: 'Cuaderno Minimalista', category: 'Costura Copta' },
  { id: '4', title: 'Libreta Kraft', category: 'Costura Copta' },
  { id: '5', title: 'Álbum de Recuerdos', category: 'Encuadernación' },
  { id: '6', title: 'Libreta Botánica', category: 'Costura Copta' },
];

export function Gallery() {
  return (
    <section className="py-24 px-6 md:px-12 bg-warm-200">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-warm-800 text-center mb-12">
          Galería
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_ITEMS.map((item) => (
            <div key={item.id} className="group relative">
              {/* Image placeholder */}
              <div className="aspect-square bg-warm-400 rounded-lg overflow-hidden">
                <div className="w-full h-full flex items-center justify-center group-hover:bg-warm-300 transition-colors">
                  <span className="font-body text-warm-400 text-xs">{item.title}</span>
                </div>
              </div>
              <div className="mt-2">
                <h3 className="font-body text-sm font-medium text-warm-800">{item.title}</h3>
                <p className="font-body text-xs text-warm-500">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
