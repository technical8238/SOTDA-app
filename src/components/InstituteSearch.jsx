import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { institutes } from '../data'

const InstituteSearch = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredInstitutes, setFilteredInstitutes] = useState(institutes)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    const term = e.target.value
    setSearchTerm(term)
    const filtered = institutes.filter(inst => 
      inst.name.toLowerCase().includes(term.toLowerCase())
    )
    setFilteredInstitutes(filtered)
  }

  const selectInstitute = (institute) => {
    // Navigate to coupon code page with institute data
    navigate('/coupon-code', { state: { institute } })
  }

  return (
    <div className="main-content-wrapper">
      <div className="container mt-5">
      <h2 className="text-center mb-4">Institute Search</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search for your school/college (e.g., ABC School)"
            value={searchTerm}
            onChange={handleSearch}
          />
          <div className="list-group">
            {filteredInstitutes.map((inst, index) => (
              <button
                key={index}
                className="list-group-item list-group-item-action"
                onClick={() => selectInstitute(inst)}
              >
                {inst.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default InstituteSearch
