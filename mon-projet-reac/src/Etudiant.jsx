const Etudiant = ({ nom, age, sexe, dateNaissance }) => (
  <article className="student-card">
    <h2>{nom}</h2>
    <p>
      <strong>Âge :</strong> {age} ans
    </p>
    <p>
      <strong>Sexe :</strong> {sexe}
    </p>
    <p>
      <strong>Date de naissance :</strong> {dateNaissance}
    </p>
  </article>
)

export default Etudiant