import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Nav from "./components/Nav";
import NotFound  from "./components/NotFound";
import Collection from "./components/Collection";
import Men from "./components/Men";
import Return from "./components/Return";
import { useContext, useState } from "react";
import {cs} from "./components/Men"


function App() {
   const [theme,change] =  useState("dark");
   
  return (
    // <BrowserRouter>
    //    <Nav />
     
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/about/:id" element={<Return />} />

    //     <Route path="/bn" element={<Nav />} />
    //     <Route path="*" element={<NotFound />} />
    //     <Route path="/collection" element={<Collection />}>
    //        <Route path="men" element={<Men />} />
    //      </Route>

    //   </Routes>
    // </BrowserRouter>
   
    // <div>
    // <div>
    //   <h1>this is {theme}</h1>
    //   <h1>hello </h1>
    //   <Nav  theme={theme} change={change} />
    // </div>
    // </div>
    <>
     <div>
         <Men>
         <Home />
          </Men>
     </div>
    </>
  );
}

export default App;