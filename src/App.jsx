
import './App.css'

function App() {
 

  return (
    <>
      
      <h1>Vite + React</h1>
      <Pet></Pet>
      
      
    </>
  )
}
function Pet () {
   const name = "Mini";
   const age = 2;
  return(
    <div>
         <h1> About My Pet </h1>
         <p> my pet name is : {name} and age is : {age}</p>
    </div>

  )
}
export default App
