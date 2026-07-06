import { useState } from "react";
import "./App.css";

export default function SuperHeroForm() {
  const powerSourceOptions = [
    "Bitten by a strange creature",
    "Radioactive exposure",
    "Science experiment",
    "Alien heritage",
    "Ancient artifact discovery",
    "Other",
  ];

  const powersOptions = [
    "Super Strength",
    "Super Speed",
    "Flight",
    "Invisibility",
    "Telekinesis",
    "Other",
  ];

  const [heroName, setHeroName] = useState("");
  const [realName, setRealName] = useState("");
  const [powerSource, setPowerSource] = useState("");
  const [powers, setPowers] = useState("");

  const handlePowersChange = (e) => {
    const { value, checked } = e.target;
    setPowers(checked ? [...powers, value] : powers.filter((p) => p !== value));
  };

  return (
    <div className="form-wrap">
      <h2>Superhero Application Form</h2>
      <p>Please complete all fields</p>
      <form
        method="post"
        action="https://superhero-application-form.freecodecamp.org"
      >
        <div className="section">
          <label>
            Hero Name
            <input
              type="text"
              value={heroName}
              onChange={(e) => setHeroName(e.target.value)}
            />
          </label>
          <label>
            Real Name
            <input
              type="password"
              value={realName}
              onChange={(e) => setRealName(e.target.value)}
            />
          </label>
          <label className="section column">
            How dd you get your powers?
            <select
              value={powerSource}
              onChange={(e) => setPowerSource(e.target.value)}
            >
              <option value="">Select One</option>
              {powerSourceOptions.map((source) => (
                <option value={source}>{source}</option>
              ))}
            </select>
          </label>
          <label className="section column">
            List your Powers(Select all that applies):
            {powersOptions.map((power) => (
              <label key={power}>
                <input
                  type="checkbox"
                  value={power}
                  checked={powers.includes(power)}
                  onChange={handlePowersChange}
                />
                <span>{power}</span>
              </label>
            ))}
          </label>
          <button
            className="submit-btn"
            type="submit"
            disabled={
              !heroName || !realName || !powerSource || !powers.length === 0
            }
          >
            Join the League
          </button>
        </div>
      </form>
    </div>
  );
}
