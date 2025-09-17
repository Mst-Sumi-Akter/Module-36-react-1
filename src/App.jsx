
import './App.css'
import ToDo from './Todo';
import Actor from './actor';
import Singer from './singer';
import Library from './library';

function App() {

   // const actors = ['Bappa Raj', 'Omar Sunny', 'Salman Shah', 'Jasim', 'Anwar', 'Rajjak'];

  const singers = [
    { id: 1, name: 'Dr. Mahfuz', age: 68 },
    { id: 2, name: 'Tahsan', age: 45 },
    { id: 3, name: 'shuvro Deb', age: 57 }
  ];
 const books = [
    { id: 1, name: 'Physics', price: 250 },
    { id: 2, name: 'Chemistry', price: 350 },
    { id: 3, name: 'Math', price: 255 },
    { id: 4, name: 'Biology', price: 290 },
  ]

 const time = 50;
  return (
   

    <>
      
      <h1>Vite + React</h1>

      
      <Library books={books}></Library>


      {
        singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)
      }
      {/* 
      {
        actors.map(actor => <Actor actor={actor}></Actor>)
      } */}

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
