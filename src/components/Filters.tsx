interface FiltersProps {
  name: string
  school: string
  houses: readonly string[]
  onNameChange: (value: string) => void
  onSchoolChange: (value: string) => void
}

function Filters({ name, school, houses, onNameChange, onSchoolChange }: FiltersProps) {
  return (
    <section className="filters" aria-label="Character filters">
      <div className="filter">
        <label className="filter__label" htmlFor="name-filter">
          Name
        </label>
        <input
          id="name-filter"
          className="filter__control"
          type="text"
          placeholder="Hermione"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </div>

      <div className="filter">
        <label className="filter__label" htmlFor="school-filter">
          School
        </label>
        <select
          id="school-filter"
          className={
            'filter__control filter__select' +
            (school === '' ? ' filter__select--placeholder' : '')
          }
          value={school}
          onChange={(event) => onSchoolChange(event.target.value)}
        >
          <option value="">Choose one</option>
          {houses.map((house) => (
            <option key={house} value={house}>
              {house}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}

export default Filters
