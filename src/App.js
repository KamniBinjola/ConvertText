
import './App.css';
import Navbar from './Components/Navbar';
import Textform from './Components/Textform';
import React, {useState} from 'react';
import Alert from './Components/Alert';

function App() {
const[mode,setMode]= useState('light');
const[alert,setalert]=useState(null);
const showalert=(message,type)=>{
  setalert({
    msg:message,
    type:type

    
  })
  setTimeout(()=>{
    setalert(null);
 },2000)
  
  }
const toggleMode=()=>{
  if(mode==='light'){
    setMode('dark');
    document.body.style.backgroundColor='grey';
    showalert("Dark mode has been enabled","Success");
  }
  else{
    setMode('light');
    document.body.style.backgroundColor='white'; 
    showalert("Light mode has been enabled","Success");
  }
}

  
return ( 
<>
<Navbar title="TextReco" mode={mode} toggleMode={toggleMode}/>
<Alert alert={alert}/>

<div className="container mb-3">
  <Textform showalert={showalert}heading="Enter your text to ananlyze" mode={mode}/>
  
</div>

</>
);
}
export default App; 

    