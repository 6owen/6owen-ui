const dotRows = [14, 16, 14]

function drilledHoles(count: number) {
  return Array.from({ length: count }, (_, index) => <i key={index} />)
}

export function StudioGrille({ rectangular = false }: { rectangular?: boolean }) {
  if (rectangular) {
    return <span className="studio-grille studio-grille--rectangular" aria-hidden="true">{drilledHoles(54)}</span>
  }
  return <span className="studio-grille studio-grille--staggered" aria-hidden="true">
    {dotRows.map((count, index) => <span className="studio-grille-row" key={index}>{drilledHoles(count)}</span>)}
  </span>
}

export function StudioDivider({ empty = false }: { empty?: boolean }) {
  return <div aria-hidden="true" className="studio-divider studio-material-seam">
    <div className="studio-divider-rail studio-material-rail">{!empty && <StudioGrille />}</div>
  </div>
}
