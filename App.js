import React from 'react';
import logo from './logo.svg';
import download from './download.jpg';
import car1 from './car1.jpg';
import car2 from './car2.jpg';
import car3 from './car3.jpg';
import car4 from './car4.jpg';
import background from './background.jpg';
import './App.css';
import { BarChart2, Cloud, Cpu, Package, Settings, Shield } from "lucide-react";
import Firstpage from './components/Firstpage';
import Content from './components/Content';
import Center from './components/Center';
import Secondpage from './components/Secondpage';
import H1 from './components/H1';
import Last from './components/Last';
import Hh from './components/Hh';
import Next from './components/Next.';

function App() {
  return (
    <div className="App">
      <Firstpage />
      <Content />
      <Secondpage />
      <H1 />
      <Center />
      <Last />
     <Hh/>
      
      <Next/>
    </div>
  );
}

export default App;