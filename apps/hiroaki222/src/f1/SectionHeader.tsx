export const SectionHeader = ({ title, hasSeparator = true }: { title: string; hasSeparator?: boolean }) => (
  <div className="sec-head">
    {hasSeparator && <div className="sep" aria-hidden />}
    <h2>{title}</h2>
  </div>
)
