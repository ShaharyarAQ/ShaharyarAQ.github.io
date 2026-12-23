import { useEffect,useState } from 'react';
import { HashRouter,Routes,Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import ProjectDetails from './components/ProjectDetails';
export default function App(){const [theme,setTheme]=useState(()=>localStorage.getItem('portfolio-theme')==='light'?'light':'dark');useEffect(()=>{document.documentElement.setAttribute('data-bs-theme',theme);localStorage.setItem('portfolio-theme',theme)},[theme]);return <HashRouter><Navigation theme={theme} toggle={()=>setTheme(t=>t==='dark'?'light':'dark')}/><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:id" element={<ProjectDetails/>}/><Route path="*" element={<Home/>}/></Routes>
<footer className="container-fluid main-container py-4 muted px-3 px-md-4 px-lg-5">© {new Date().getFullYear()} Shaharyar Ahmad Qureshi</footer></HashRouter>}
