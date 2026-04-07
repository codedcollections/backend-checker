import { useState } from "react"

const Form = () => {
  const LIGHT_LEVELS = {
    directSun: "directSun",
    bright: "bright",
    partial: "partial",
    low: "low",
  }

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    species: "",
    lightLevels: LIGHT_LEVELS.bright,
    ownerId: "",
    coordinates: [0, 0],
    meetingTime: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCoordinatesChange = (index, value) => {
    const newCoords = [...formData.coordinates]
    newCoords[index] = Number(value)

    setFormData((prev) => ({
      ...prev,
      coordinates: newCoords,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await fetch(
        "https://webbshop-2026-be-grupp-2.vercel.app/plants",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      )

      const data = await res.json()
      console.log("Created plant:", data)
    } catch (err) {
      console.error("Error creating plant:", err)
    }
  }

  /*   const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(JSON.stringify(formData))
  } */

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Plant</h2>

      <input
        type="text"
        name="name"
        placeholder="Plant name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="image"
        placeholder="Image URL or Base64"
        value={formData.image}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="species"
        placeholder="Species"
        value={formData.species}
        onChange={handleChange}
        required
      />

      <select
        name="lightLevels"
        value={formData.lightLevels}
        onChange={handleChange}
      >
        {Object.values(LIGHT_LEVELS).map((level) => (
          <option key={level} value={level}>
            {level}
          </option>
        ))}
      </select>

      <input
        type="text"
        name="ownerId"
        placeholder="Owner ID"
        value={formData.ownerId}
        onChange={handleChange}
        required
      />

      <div>
        <input
          type="number"
          placeholder="Latitude"
          onChange={(e) => handleCoordinatesChange(0, e.target.value)}
        />
        <input
          type="number"
          placeholder="Longitude"
          onChange={(e) => handleCoordinatesChange(1, e.target.value)}
        />
      </div>

      <input
        type="text"
        name="meetingTime"
        placeholder="Meeting time"
        value={formData.meetingTime}
        onChange={handleChange}
        required
      />

      <button type="submit">Create Plant</button>
    </form>
  )
}
export default Form
