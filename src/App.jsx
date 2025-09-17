
import { hydrateRoot } from 'react-dom/client';
import './App.css'
import ToDo from './Todo';

function App() {
 
 const time = 50;
  return (
   

    <>
      
      <h1>Vite + React</h1>
      <ToDo task='learn react' isDone = {true} time={10}> </ToDo>
      <ToDo task='learn react' isDone = {true} time={20}> </ToDo>
      <ToDo task='learn react' isDone = {false}> </ToDo>
      <ToDo task='learn react' isDone = {true} time={30}>  </ToDo>
      {/* <Pet></Pet>
      
      <Students></Students>
      <Students></Students>
      <Pet></Pet>
       <h1>Developer List</h1>
      <Developer name="sumi" tech="js"></Developer>
      <Developer name="mimi" tech="python"></Developer>
      <Developer name="moon" tech="java"></Developer>
       <h1>Students List</h1>
      <StudentsOfREC name = 'sumi' subject='CSE'></StudentsOfREC>
      <StudentsOfREC name = 'nipa' subject='CSE'></StudentsOfREC>
      <StudentsOfREC name = 'mimi' subject='ICE'></StudentsOfREC>
      <StudentsOfREC name = 'moon' subject='EEE'></StudentsOfREC> */}

    </>
  )
}
function Developer(props) {
  // console.log(props);
  return (
    <div style={{
      border: '2px solid green',
      borderRadius: '20px',
      margin : '5px'
    }}>
      <h3>Developer : {props.name}</h3>
      <p>Technology : {props.tech}</p>
    </div>
  )
}
function Pet () {
   const name = "Mini";
   const age = 2;
   const petStyle = {
    color: 'white',
    textAlign: 'center'
   
  }
  return(
    <div style={petStyle}>
         <h1> About My Pet </h1>
         <p> my pet name is : {name} and age is : {age}</p>
    </div>

  )
}
function Students () {
  return(
     <div className='students'>
    <p>sumi</p>
    <p>nipa</p>
   </div>
  )
}

function StudentsOfREC (props) {
  // console.log(props);
  return (
     
    <div style={{
      border: '2px solid red',
      borderRadius: '20px',
      margin : '5px'
    }}>
      <h3>Student Name : {props.name}</h3>
      <p>Depatment : {props.subject}</p>
    </div>
  )
}
export default App
