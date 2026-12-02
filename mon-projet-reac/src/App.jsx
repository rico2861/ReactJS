import './App.css'
import Etudiant from './Etudiants.jsx'

const App = () => (
  <main>
    <h1>Comprendre les props</h1>
    <section className="students">
      <Etudiant
        nom="Jean"
        age={10}
        sexe="Masculin"
        dateNaissance="2016-04-12"
      />
      <Etudiant
        nom="Marie"
        age={12}
        sexe="Féminin"
        dateNaissance="2014-08-03"
      />
    </section>
  </main>
)

export default App
